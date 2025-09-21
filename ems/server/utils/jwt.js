// server/utils/jwt.js
const jwt    = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET;

exports.sign   = payload => jwt.sign(payload, SECRET, { expiresIn:'2h' });
exports.verify = token   => jwt.verify(token, SECRET);