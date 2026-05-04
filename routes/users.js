const express = require('express');
const router = express.Router();
const db = require('../db');

// Middleware to check if user is logged in
const requireLogin = (req, res, next) => {
    if (!req.session.user) return res.redirect('/login');
    next();
};

// Admin dashboard - View all users and machines
router.get('/admin', requireLogin, async (req, res) => {
    if (req.session.user.role !== 'admin') return res.status(403).send('Forbidden');

    try {
        const [users] = await db.query(`
            SELECT u.user_id, u.name, u.email, 
                   CASE 
                       WHEN a.admin_id IS NOT NULL THEN 'admin'
                       WHEN w.worker_id IS NOT NULL THEN 'worker'
                       WHEN e.engineer_id IS NOT NULL THEN 'engineer'
                       ELSE 'unknown'
                   END AS role
            FROM users u
            LEFT JOIN ADMIN a ON u.user_id = a.admin_id
            LEFT JOIN WORKER w ON u.user_id = w.worker_id
            LEFT JOIN ENGINEER e ON u.user_id = e.engineer_id
            WHERE a.admin_id IS NULL
        `);
        const [machines] = await db.query(`
            SELECT m.*, 
                   w.name AS worker_name, 
                   e.name AS engineer_name
            FROM MACHINES m
            LEFT JOIN users w ON m.assigned_worker_id = w.user_id
            LEFT JOIN users e ON m.assigned_engineer_id = e.user_id
        `);
        res.render('admin', { users, machines, error: null });
    } catch (err) {
        console.error(err);
        res.render('admin', { users: [], machines: [], error: 'Failed to load data.' });
    }
});

module.exports = router;
