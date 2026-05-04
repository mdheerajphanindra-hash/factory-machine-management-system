const express = require('express');
const router = express.Router();
const db = require('../db');
const { requireRole } = require('../utils/auth');

router.get('/admin', requireRole('admin'), async (req, res, next) => {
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
        next(err);
    }
});

module.exports = router;
