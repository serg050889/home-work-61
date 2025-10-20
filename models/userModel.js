let users = [ { id: '1', name: 'Alice' }, { id: '2', name: 'Bob' } ];
module.exports.findAll = () => users;
module.exports.findById = id => users.find(u => u.id === id);
module.exports.create = ({ name }) => { const id = String(users.length + 1); const u = { id, name }; users.push(u); return u; };