// server/models/EssaySubmission.js
const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('EssaySubmission',{
  id:               { type: DataTypes.UUID, defaultValue:DataTypes.UUIDV4, primaryKey:true },
  studentId:        DataTypes.UUID,
  examId:           DataTypes.UUID,
  assignedExaminer: DataTypes.UUID,
  pages:            DataTypes.JSON
});