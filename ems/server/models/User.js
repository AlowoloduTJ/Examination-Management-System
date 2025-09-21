// server/models/User.js
const { DataTypes } = require('sequelize');
const db = require('../config/db');

module.exports = db.define('User',{
  id:            { type: DataTypes.UUID, defaultValue:DataTypes.UUIDV4, primaryKey:true },
  email:         { type: DataTypes.STRING, unique:true, allowNull:true },
  matric:        { type: DataTypes.STRING, unique:true, allowNull:true },
  role:          DataTypes.ENUM('student','teacher','admin'),
  password:      DataTypes.TEXT,
  currentDevice: DataTypes.STRING
});