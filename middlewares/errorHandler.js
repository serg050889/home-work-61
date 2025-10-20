module.exports = (err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).type('text/plain').send(err.message || 'Server Error');
};