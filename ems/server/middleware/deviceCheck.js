// server/middleware/deviceCheck.js
const User = require('../models/User');

module.exports = async (req,res,next) => {
  const d = req.headers['x-device-id'];
  const u = await User.findByPk(req.user.id);
  if (u.currentDevice && u.currentDevice !== d)
    return res.status(403).json({ message:'Session active elsewhere.' });
  u.currentDevice = d;
  await u.save();
  next();
};