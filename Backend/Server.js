const express = require('express');
const cors = require('cors');
const pool = require('./src/config/db');
const usersRoutes = require('./src/routes/usersRoutes');
const problemsRoutes = require('./src/routes/problemsRoutes');
const discussionsRoutes = require('./src/routes/discussionsRoutes');
const runRoutes = require('./src/routes/runRoutes');
const submissionsRoutes = require('./src/routes/submissionsRoutes');

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
}));
app.use(express.json());
app.use('/api/users', usersRoutes);
app.use('/api/problems', problemsRoutes);
app.use('/api/discussions', discussionsRoutes);
app.use('/api/run', runRoutes);
app.use('/api/submissions', submissionsRoutes);

app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.status(200).json({ status: 'ok', database: 'connected' });
    } catch (error) {
        console.error('Health check failed to connect to PostgreSQL:', error);
        res.status(503).json({ status: 'error', database: 'disconnected' });
    }
});

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid JSON.' });
    if (error.type === 'entity.too.large') return res.status(413).json({ error: 'Request is too large.' });
    console.error('API request failed:', error);
    res.status(500).json({ error: 'Something went wrong. Please try again.' });
});

const server = app.listen(port, '0.0.0.0', () => {
    console.log(`API server listening on port ${port}`);
});

const shutdown = (signal) => {
    console.log(`${signal} received; shutting down`);
    server.close((error) => {
        if (error) {
            console.error('Failed to close the API server:', error);
            process.exitCode = 1;
        }

        pool.end().catch((poolError) => {
            console.error('Failed to close the PostgreSQL pool:', poolError);
            process.exitCode = 1;
        });
    });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
