// server/controllers/auth.controller.js
const User      = require('../models/User');
const { sign }  = require('../utils/jwt');
const { encrypt, decrypt } = require('../utils/crypto');
const smtp      = require('../config/smtp');

exports.login = async (req,res) => {
  const { role,email,matric,password,deviceId } = req.body;
  let user = role==='student'
    ? await User.findOne({where:{matric}})
    : await User.findOne({where:{email}});

  if (!user) {
    const p = encrypt(password);
    user = await User.create({ email, matric, role, password:p });
  }
  else if (decrypt(user.password)!==password) {
    return res.status(401).json({ message:'Bad credentials.' });
  }

  if (user.currentDevice && user.currentDevice!==deviceId) {
    return res.status(403).json({ message:'Session active elsewhere.' });
  }

  user.currentDevice = deviceId;
  await user.save();

  const token = sign({ id:user.id, role:user.role, matric:user.matric });
  res.json({ token, role });
};

exports.requestReset = async (req,res) => {
  const { email } = req.body;
  const user = await User.findOne({where:{email}});
  if (!user) return res.status(404).json({ message:'No user.' });

  const token = sign({ id:user.id }, '15m');
  const link  = `${process.env.FRONTEND_URL}/reset/${token}`;
  await smtp.sendMail({
    to:email, subject:'Password Reset',
    html:`<a href="${link}">Reset your password</a>`
  });

  res.json({ message:'Reset link sent.' });
};