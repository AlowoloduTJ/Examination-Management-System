// server/config/db.js
const { Sequelize } = require('sequelize');
module.exports = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  { host:process.env.DB_HOST, dialect:'mysql' }
);

// server/config/smtp.js
const nodemailer = require('nodemailer');
module.exports = nodemailer.createTransport({
  host:     process.env.SMTP_HOST,
  port:    +process.env.SMTP_PORT,
  secure:   true,
  auth:     { user:process.env.SMTP_USER, pass:process.env.SMTP_PASS }
});