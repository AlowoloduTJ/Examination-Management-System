// server/controllers/exam.controller.js
const Exam = require('../models/Exam');

exports.createExam = async (req,res) => {
  const exam = await Exam.create(req.body);
  res.json(exam);
};

exports.randomizeCBT = async (req,res) => {
  const exam = await Exam.findByPk(req.params.id);
  if (exam.questionPool.length < 200) {
    return res.status(400).json({ message:'Not enough questions to randomise' });
  }
  const set = exam.questionPool.sort(()=>0.5-Math.random())
                  .slice(0, exam.numQuestions);
  res.json(set);
};
