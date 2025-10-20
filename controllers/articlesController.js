const articleModel = require('../models/articleModel');
exports.list = (req, res) => res.type('text/plain').send(articleModel.findAll().map(a => `${a.id}: ${a.title}`).join('\n'));
exports.get = (req, res) => {
    const a = req.article || articleModel.findById(req.params.articleId);
    if (!a) return res.status(404).type('text/plain').send('Article not found');
    res.type('text/plain').send(`Article ${a.id}: ${a.title}`);
};
exports.create = (req, res) => {
    const { title, content } = req.body || {}; const authorId = req.session?.user?.id || 'anon';
    const a = articleModel.create({ title, content, authorId });
    res.type('text/plain').send(`Created article ${a.id}`);
};