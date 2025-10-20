let articles = [ { id: '1', title: 'First', content: 'Hello', authorId: '1' }, { id: '2', title: 'Second', content: 'World', authorId: '2' } ];
module.exports.findAll = () => articles;
module.exports.findById = id => articles.find(a => a.id === id);
module.exports.create = ({ title, content, authorId }) => { const id = String(articles.length + 1); const a = { id, title, content, authorId }; articles.push(a); return a; };