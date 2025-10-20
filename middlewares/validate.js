const { validationResult } = require('express-validator');
module.exports.validateRequest = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        const first = errors.array()[0];
        return res.status(400).type('text/plain').send(`${first.param}: ${first.msg}`);
    }
    next();
};