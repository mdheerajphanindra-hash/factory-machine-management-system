const express = require('express');
const router = express.Router();
const db = require('../db');
const sendAssignmentEmail = require('../utils/mailer');
const { requireRole } = require('../utils/auth');

router.get('/worker', requireRole('worker'), async (req, res, next) => {
    try {
        const [machines] = await db.query('SELECT * FROM MACHINES');
        const [engineers] = await db.query(
            'SELECT u.* FROM users u JOIN ENGINEER e ON u.user_id = e.engineer_id'
        );
        const assignedMachines = machines.filter(
            (machine) => machine.assigned_worker_id === req.session.user.user_id
        );

        res.render('worker', {
            machines,
            assignedMachines,
            engineers,
            user: req.session.user
        });
    } catch (err) {
        next(err);
    }
});

router.post('/mark-damaged/:id', requireRole('worker'), async (req, res, next) => {
    try {
        await db.query('UPDATE MACHINES SET status = "Maintenance" WHERE machine_id = ?', [req.params.id]);
        res.redirect('/machines/worker');
    } catch (err) {
        next(err);
    }
});

router.post('/assign-engineer/:id', requireRole('worker'), async (req, res, next) => {
    const { engineer_id } = req.body;
    const worker_id = req.session.user.user_id;
    const machine_id = req.params.id;

    try {
        await db.query(
            'UPDATE MACHINES SET assigned_engineer_id = ?, assigned_worker_id = ? WHERE machine_id = ?',
            [engineer_id, worker_id, machine_id]
        );

        const [engineers] = await db.query(
            'SELECT email FROM users WHERE user_id = ?',
            [engineer_id]
        );
        const [machines] = await db.query(
            'SELECT machine_name FROM MACHINES WHERE machine_id = ?',
            [machine_id]
        );

        if (engineers[0] && machines[0]) {
            await sendAssignmentEmail(engineers[0].email, machines[0].machine_name);
        }

        res.redirect('/machines/worker');
    } catch (err) {
        next(err);
    }
});

router.post('/worker/mark-done', requireRole('worker'), async (req, res, next) => {
    let { machine_ids } = req.body;

    if (!machine_ids) return res.redirect('/machines/worker');
    if (!Array.isArray(machine_ids)) machine_ids = [machine_ids];

    try {
        const placeholders = machine_ids.map(() => '?').join(',');
        await db.query(
            `UPDATE MACHINES SET assigned_worker_id = NULL WHERE machine_id IN (${placeholders})`,
            machine_ids
        );
        res.redirect('/machines/worker');
    } catch (err) {
        next(err);
    }
});

router.get('/engineer', requireRole('engineer'), async (req, res, next) => {
    try {
        const [machines] = await db.query(
            'SELECT * FROM MACHINES WHERE assigned_engineer_id = ?',
            [req.session.user.user_id]
        );
        res.render('engineer', { machines, user: req.session.user });
    } catch (err) {
        next(err);
    }
});

router.post('/engineer/start-work/:id', requireRole('engineer'), async (req, res) => {
    res.redirect('/machines/engineer');
});

router.post('/mark-running/:id', requireRole('engineer'), async (req, res, next) => {
    try {
        await db.query(
            'UPDATE MACHINES SET status = "Running", assigned_engineer_id = NULL WHERE machine_id = ?',
            [req.params.id]
        );
        res.redirect('/machines/engineer');
    } catch (err) {
        next(err);
    }
});

router.post('/engineer/mark-done', requireRole('engineer'), async (req, res, next) => {
    let { machine_ids } = req.body;

    if (!machine_ids) return res.redirect('/machines/engineer');
    if (!Array.isArray(machine_ids)) machine_ids = [machine_ids];

    try {
        const placeholders = machine_ids.map(() => '?').join(',');
        await db.query(
            `UPDATE MACHINES SET status = 'Running', assigned_engineer_id = NULL WHERE machine_id IN (${placeholders})`,
            machine_ids
        );
        res.redirect('/machines/engineer');
    } catch (err) {
        next(err);
    }
});

module.exports = router;
