const userModel = require('../models/userModel');
exports.list = (req, res) => res.type('text/plain').send(userModel.findAll().map(u => `${u.id}: ${u.name}`).join('\n'));
exports.get = (req, res) => {
    const user = userModel.findById(req.params.userId);
    if (!user) return res.status(404).type('text/plain').send('User not found');
    res.type('text/plain').send(`User ${user.id}: ${user.name}`);
};
exports.create = (req, res) => {
    const { name } = req.body || {}; const user = userModel.create({ name });
    res.type('text/plain').send(`Created user ${user.id}`);
};