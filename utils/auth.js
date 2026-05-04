const db = require('../db');

async function resolveUserRole(userId) {
    const [admins] = await db.execute('SELECT admin_id FROM ADMIN WHERE admin_id = ?', [userId]);
    if (admins.length > 0) return 'admin';

    const [workers] = await db.execute('SELECT worker_id FROM WORKER WHERE worker_id = ?', [userId]);
    if (workers.length > 0) return 'worker';

    const [engineers] = await db.execute('SELECT engineer_id FROM ENGINEER WHERE engineer_id = ?', [userId]);
    if (engineers.length > 0) return 'engineer';

    return null;
}

async function buildSessionUser(user) {
    const role = await resolveUserRole(user.user_id);

    if (!role) {
        return null;
    }

    return {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        role
    };
}

function requireLogin(req, res, next) {
    if (!req.session.user) {
        return res.redirect('/login');
    }

    return next();
}

function requireRole(role) {
    return (req, res, next) => {
        if (!req.session.user) {
            return res.redirect('/login');
        }

        if (req.session.user.role !== role) {
            return res.status(403).send('Forbidden');
        }

        return next();
    };
}

module.exports = {
    buildSessionUser,
    requireLogin,
    requireRole,
    resolveUserRole
};
