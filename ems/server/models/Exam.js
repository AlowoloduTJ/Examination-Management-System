// server/models/Exam.js
const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('Exam',{
  id:           { type: DataTypes.UUID, defaultValue:DataTypes.UUIDV4, primaryKey:true },
  title:        DataTypes.STRING,
  type:         DataTypes.ENUM('cbt','essay'),
  numQuestions: DataTypes.INTEGER,
  duration:     DataTypes.INTEGER,
  questionPool: DataTypes.JSON
});