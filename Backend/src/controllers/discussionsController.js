const discussions = require('../models/discussionsModel');
const votes = require('../models/votesModel');
const { decoratePost, levelFor, shouldCollapse } = require('../services/reputationService');

const categories = new Set(['solutions', 'bugs', 'general']);
const validId = id => /^[1-9]\d{0,18}$/.test(id) && BigInt(id) <= 9223372036854775807n;
const validText = (value, max) => typeof value === 'string' && value.trim().length > 0 &&
    value.trim().length <= max && !value.includes('\u0000');

function checkId(key) {
    return (req, res, next) => {
        if (!validId(req.params[key])) return res.status(400).json({ error: 'Invalid ID.' });
        next();
    };
}

const missing = res => res.status(404).json({ error: 'Discussion not found.' });
const forbidden = res => res.status(403).json({ error: 'You do not have permission to change this post.' });

async function list(req, res) {
    const { problemId } = req.params;
    const { category = 'general', sort = 'newest', offset = '0' } = req.query;
    if (!categories.has(category) || !['top', 'newest'].includes(sort) ||
        typeof offset !== 'string' || !/^\d{1,6}$/.test(offset)) {
        return res.status(400).json({ error: 'Invalid discussion category, sort, or offset.' });
    }
    if (!await discussions.problemExists(problemId)) return res.status(404).json({ error: 'Problem not found.' });
    const posts = await discussions.list(problemId, category, sort, req.user?.id ?? null, Number(offset));
    res.json({ posts: posts.slice(0, 20).map(decoratePost), next_offset: posts.length > 20 ? Number(offset) + 20 : null });
}

async function create(req, res) {
    const { category, title, content_md } = req.body || {};
    if (!categories.has(category) || !validText(title, 200) || !validText(content_md, 20000)) {
        return res.status(400).json({ error: 'Choose a category and enter a title (up to 200 characters) and body (up to 20,000 characters).' });
    }
    const post = await discussions.create(req.params.problemId, req.user.id, category, title.trim(), content_md.trim());
    if (!post) return res.status(404).json({ error: 'Problem not found.' });
    res.status(201).json({ post });
}

async function get(req, res) {
    const { discussionId } = req.params;
    const post = await discussions.find(discussionId, req.user?.id ?? null);
    if (!post) return missing(res);
    const replies = await discussions.listReplies(discussionId);
    res.json({ post: decoratePost(post), replies: replies.map(reply => ({ ...reply, level: levelFor(reply.reputation) })) });
}

async function update(req, res) {
    const { discussionId } = req.params;
    const { title, content_md } = req.body || {};
    if ((title === undefined && content_md === undefined) ||
        (title !== undefined && !validText(title, 200)) ||
        (content_md !== undefined && !validText(content_md, 20000))) {
        return res.status(400).json({ error: 'Enter a valid title or body.' });
    }
    const post = await discussions.update(discussionId, req.user.id, {
        title: title?.trim(), content_md: content_md?.trim(),
    });
    if (post) return res.json({ post });
    if (await discussions.find(discussionId, null)) return forbidden(res);
    return missing(res);
}

async function remove(req, res) {
    const { discussionId } = req.params;
    if (await discussions.remove(discussionId, req.user.id)) return res.status(204).end();
    if (await discussions.find(discussionId, null)) return forbidden(res);
    return missing(res);
}

async function reply(req, res) {
    const { content_md } = req.body || {};
    if (!validText(content_md, 20000)) {
        return res.status(400).json({ error: 'Enter a reply (up to 20,000 characters).' });
    }
    const result = await discussions.createReply(req.params.discussionId, req.user.id, content_md.trim());
    if (!result) return missing(res);
    res.status(201).json({ reply: result });
}

async function vote(req, res) {
    const value = req.body?.vote;
    if (![-1, 0, 1].includes(value)) return res.status(400).json({ error: 'Vote must be -1, 0, or 1.' });
    const result = await votes.setVote(req.params.discussionId, req.user.id, value);
    if (result.status === 'missing') return missing(res);
    if (result.status === 'self') return res.status(403).json({ error: 'You cannot vote on your own post.' });
    res.json({ ...result, collapsed: shouldCollapse(result.score) });
}

module.exports = { checkId, validText, list, create, get, update, remove, reply, vote };
