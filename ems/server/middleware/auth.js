// server/middleware/auth.js
const { verify } = require('../utils/jwt');

module.exports = (req,res,next) => {
  try {
    req.user = verify(req.headers.authorization.split(' ')[1]);
    next();
  } catch {
    res.status(401).json({ message:'Unauthorized' });
  }
};
