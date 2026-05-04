require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const { requireLogin } = require('./utils/auth');

const app = express();
const isProduction = process.env.NODE_ENV === 'production';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
    next();
});
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || 'change-this-session-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: isProduction,
        maxAge: 1000 * 60 * 60 * 8
    }
}));

app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    next();
});

const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const machinesRoutes = require('./routes/machines');

app.use('/', authRoutes);
app.use('/users', usersRoutes);
app.use('/machines', machinesRoutes);

app.get('/', (req, res) => {
    if (req.session.user) {
        return res.redirect('/dashboard');
    }

    return res.redirect('/login');
});

app.get('/dashboard', requireLogin, (req, res) => {
    const role = req.session.user.role;

    if (role === 'admin') return res.redirect('/users/admin');
    if (role === 'worker') return res.redirect('/machines/worker');
    if (role === 'engineer') return res.redirect('/machines/engineer');

    req.session.destroy(() => {
        res.redirect('/login');
    });
});

app.use((req, res) => {
    res.status(404).send('Page not found');
});

app.use((err, req, res, next) => {
    console.error(err);

    if (res.headersSent) {
        return next(err);
    }

    return res.status(500).send('Something went wrong. Please try again.');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
