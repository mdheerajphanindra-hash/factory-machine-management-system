const express = require('express');
const router = express.Router();
const db = require('../db');

// Show login page
router.get('/login', (req, res) => {
    if (req.session.user) return res.redirect('/dashboard');
    res.render('login', { error: null });
});

// Handle login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const [users] = await db.execute('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
        
        if (users.length > 0) {
            const user = users[0];
            
            // Determine role
            const [admins] = await db.execute('SELECT * FROM ADMIN WHERE admin_id = ?', [user.user_id]);
            const [workers] = await db.execute('SELECT * FROM WORKER WHERE worker_id = ?', [user.user_id]);
            const [engineers] = await db.execute('SELECT * FROM ENGINEER WHERE engineer_id = ?', [user.user_id]);
            
            if (admins.length > 0) user.role = 'admin';
            else if (workers.length > 0) user.role = 'worker';
            else if (engineers.length > 0) user.role = 'engineer';
            else user.role = 'unknown';

            req.session.regenerate((err) => {
                if (err) {
                    console.error(err);
                    return res.render('login', { error: 'Session error' });
                }
                req.session.user = user;
                res.redirect('/dashboard');
            });
        } else {
            res.render('login', { error: 'Invalid email or password' });
        }
    } catch (err) {
        console.error(err);
        res.render('login', { error: 'Database error occurred' });
    }
});

// Handle logout
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) console.error(err);
        res.redirect('/login');
    });
});

module.exports = router;
