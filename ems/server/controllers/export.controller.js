// server/controllers/export.controller.js
const ExcelJS = require('exceljs');
const Exam    = require('../models/Exam');
const Essay   = require('../models/EssaySubmission');
const User    = require('../models/User');

exports.courseResults = async (req,res) => {
  const subs = await Essay.findAll({where:{examId:req.params.examId}});
  const rows = await Promise.all(subs.map(async s => {
    const u = await User.findByPk(s.studentId);
    const score = s.pages.reduce((a,p)=>a+(p.score||0),0);
    return [u.matric, score];
  }));
  const wb = new ExcelJS.Workbook(), ws = wb.addWorksheet('Course Results');
  ws.addRow(['Matric Number','Score']);
  rows.forEach(r=>ws.addRow(r));
  res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition','attachment;filename=course_results.xlsx');
  await wb.xlsx.write(res);
  res.end();
};

exports.studentResults = async (req,res) => {
  const subs = await Essay.findAll({where:{studentId:req.params.studentId}});
  const rows = await Promise.all(subs.map(async s => {
    const e = await Exam.findByPk(s.examId);
    const score = s.pages.reduce((a,p)=>a+(p.score||0),0);
    return [e.title, e.id, score];
  }));
  const wb = new ExcelJS.Workbook(), ws = wb.addWorksheet('Student Results');
  ws.addRow(['Course Title','Course Code','Score']);
  rows.forEach(r=>ws.addRow(r));
  res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
  res.setHeader('Content-Disposition','attachment;filename=student_results.xlsx');
  await wb.xlsx.write(res);
  res.end();
};
