module.exports.requireAuth = (req, res, next) => {
    if (req.session?.user) return next();
    res.status(401).type('text/plain').send('Unauthorized');
};


module.exports.mockLogin = (req, res, next) => {
    if (req.query.loginAs) req.session.user = { id: req.query.loginAs, role: 'user' };
    next();
};