// server/controllers/essay.controller.js
const Essay = require('../models/EssaySubmission');
const User  = require('../models/User');

exports.submit = async (req,res) => {
  const { examId,pages } = req.body;
  const teachers = await User.findAll({where:{role:'teacher'}, limit:3});
  const assigned = teachers[Math.floor(Math.random()*teachers.length)];
  const sub = await Essay.create({
    studentId:req.user.id,
    examId,
    assignedExaminer:assigned.id,
    pages
  });
  res.json(sub);
};

exports.markPage = async (req,res) => {
  const { submissionId } = req.params;
  const { pageNum,score,status } = req.body;
  const sub = await Essay.findByPk(submissionId);
  sub.pages = sub.pages.map(p =>
    p.pageNum===pageNum ? { ...p, score, status } : p
  );
  await sub.save();
  res.json(sub.pages);
};

exports.totalScore = async (req,res) => {
  const sub   = await Essay.findByPk(req.params.submissionId);
  const total = sub.pages.reduce((sum,p)=>sum+(p.score||0),0);
  res.json({ total });
};
