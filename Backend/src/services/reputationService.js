const COLLAPSE_SCORE = -3;

function levelFor(reputation) {
    if (reputation >= 100) return 'Expert';
    if (reputation >= 25) return 'Mentor';
    if (reputation >= 5) return 'Contributor';
    return 'Newcomer';
}

function shouldCollapse(score) {
    return score <= COLLAPSE_SCORE;
}

function decoratePost(post) {
    return { ...post, level: levelFor(post.reputation), collapsed: shouldCollapse(post.score) };
}

module.exports = { levelFor, decoratePost, shouldCollapse };
