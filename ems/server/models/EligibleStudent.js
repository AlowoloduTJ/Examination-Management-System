// server/models/EligibleStudent.js
const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('EligibleStudent',{
  examId: DataTypes.UUID,
  matric: DataTypes.STRING
});
