// server/middleware/emailCheck.js
module.exports = (req,res,next) => {
  if (!/@university\.edu$/.test(req.body.email))
    return res.status(403).json({ message:'Staff must use university email.' });
  next();
};