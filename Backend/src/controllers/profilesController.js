const profiles = require('../models/profilesModel');
const { levelFor } = require('../services/reputationService');
const { getEarnedBadges } = require('../services/badgeService');

async function get(req, res) {
    const { userId } = req.params;
    const profile = await profiles.find(userId);
    if (!profile) return res.status(404).json({ error: 'Profile not found.' });
    const [badges, activity] = await Promise.all([
        getEarnedBadges(userId), profiles.recentActivity(userId),
    ]);
    res.json({ profile: {
        ...profile, level: levelFor(profile.reputation), badges, courses_finished: null, ...activity,
    } });
}

async function update(req, res) {
    if (req.params.userId !== req.user.id) {
        return res.status(403).json({ error: 'You can only edit your own profile.' });
    }
    const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
    if (!/^[A-Za-z0-9_]{3,50}$/.test(username)) {
        return res.status(400).json({ error: 'Username must be 3–50 letters, digits, or underscores.' });
    }
    try {
        const profile = await profiles.updateUsername(req.user.id, username);
        if (!profile) return res.status(404).json({ error: 'Profile not found.' });
        res.json({ profile });
    } catch (error) {
        if (error.code === '23505') return res.status(409).json({ error: 'Username is already in use.' });
        throw error;
    }
}

module.exports = { get, update };
