// server/middleware/matricCheck.js
module.exports = (req,res,next) => {
  if (!/^[A-Z]{2}\d{4}$/.test(req.body.matric))
    return res.status(403).json({ message:'Invalid matric number.' });
  next();
};