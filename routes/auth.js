const express = require('express');
const router = express.Router();
const db = require('../db');
const { buildSessionUser } = require('../utils/auth');

router.get('/login', (req, res) => {
    if (req.session.user) return res.redirect('/dashboard');
    res.render('login', { error: null });
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {
        const [users] = await db.execute(
            'SELECT * FROM users WHERE email = ? AND password = ?',
            [email, password]
        );

        if (users.length === 0) {
            return res.render('login', { error: 'Invalid email or password' });
        }

        const sessionUser = await buildSessionUser(users[0]);

        if (!sessionUser) {
            return res.render('login', {
                error: 'Your account does not have an assigned role.'
            });
        }

        return req.session.regenerate((err) => {
            if (err) {
                console.error(err);
                return res.render('login', { error: 'Session error' });
            }

            req.session.user = sessionUser;
            return req.session.save((saveError) => {
                if (saveError) {
                    console.error(saveError);
                    return res.render('login', { error: 'Session error' });
                }

                return res.redirect('/dashboard');
            });
        });
    } catch (err) {
        console.error(err);
        return res.render('login', { error: 'Database error occurred' });
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error(err);
        }

        res.redirect('/login');
    });
});

module.exports = router;
