// server/app.js
require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const db      = require('./config/db');
const routes  = require('./routes');

(async () => {
  await db.sync();
  const app = express();
  app.use(cors());
  app.use(express.json());
  app.use('/api', routes);
  app.listen(5000, () => console.log('EMS API on :5000'));
})();
