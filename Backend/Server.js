const express = require('express');
const cors = require('cors');
const pool = require('./src/config/db');
const usersRoutes = require('./src/routes/usersRoutes');

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
}));
app.use(express.json());
app.use('/api/users', usersRoutes);

app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.status(200).json({ status: 'ok', database: 'connected' });
    } catch (error) {
        console.error('Health check failed to connect to PostgreSQL:', error);
        res.status(503).json({ status: 'error', database: 'disconnected' });
    }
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
