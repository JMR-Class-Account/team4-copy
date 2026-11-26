const badges = require('../models/badgesModel');

// Database triggers award badges when posts and accepted submissions are saved.
async function getEarnedBadges(userId) {
    const earned = await badges.listForUser(userId);
    return earned.map(badge => ({
        ...badge,
        icon: badge.name === 'First Solve' ? '🏆' : '💬',
    }));
}

module.exports = { getEarnedBadges };
