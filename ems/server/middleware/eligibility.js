// server/middleware/eligibility.js
const Eligible = require('../models/EligibleStudent');

module.exports = async (req,res,next) => {
  if (req.user.role !== 'student') return next();
  const ok = await Eligible.findOne({
    where: { examId:req.body.examId, matric:req.user.matric }
  });
  if (!ok) return res.status(403)
    .json({ message:'You are not eligible for this test.' });
  next();
};
