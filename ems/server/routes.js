// server/routes.js
const express = require('express');
const auth       = require('./middleware/auth');
const dc         = require('./middleware/deviceCheck');
const ec         = require('./middleware/emailCheck');
const mc         = require('./middleware/matricCheck');
const elig       = require('./middleware/eligibility');
const ac         = require('./controllers/auth.controller');
const exC        = require('./controllers/exam.controller');
const esC        = require('./controllers/essay.controller');
const expC       = require('./controllers/export.controller');

const router = express.Router();

// Auth
router.post('/login', mc, ec, ac.login);
router.post('/reset', ac.requestReset);

// Exams
router.post('/exams', auth, dc, exC.createExam);
router.get('/exams/:id/randomize', auth, dc, exC.randomizeCBT);

// Essays
router.post('/essays', auth, dc, elig, esC.submit);
router.post('/essays/:submissionId/mark', auth, dc, esC.markPage);
router.get('/essays/:submissionId/total', auth, dc, esC.totalScore);

// Exports
router.get('/exports/course/:examId', auth, expC.courseResults);
router.get('/exports/student/:studentId', auth, expC.studentResults);

module.exports = router;