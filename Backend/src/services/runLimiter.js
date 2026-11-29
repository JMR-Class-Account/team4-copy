// One run at a time per user (Run button, Run samples, or Submit), so a single
// account can't fill up the code runner. Lives in memory, so it resets when the API restarts.

const runningUsers = new Set();

// Returns false if this user already has a run going.
function tryStart(userId) {
    const key = String(userId);
    if (runningUsers.has(key)) return false;
    runningUsers.add(key);
    return true;
}

function finish(userId) {
    runningUsers.delete(String(userId));
}

const BUSY_MESSAGE = 'Your previous run is still going. Wait for it to finish.';

module.exports = { tryStart, finish, BUSY_MESSAGE };
