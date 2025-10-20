const articleModel = require('../models/articleModel');
module.exports.canAccessArticle = (req, res, next) => {
    const user = req.session?.user;
    const article = articleModel.findById(req.params.articleId);
    if (!article) return res.status(404).type('text/plain').send('Article not found');
    if (user && (user.id === article.authorId || user.role === 'admin')) {
        req.article = article; return next();
    }
    res.status(403).type('text/plain').send('Forbidden');
};