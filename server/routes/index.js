import express from 'express'
const router = express.Router();

import reposRoute from './repos.js'

router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.use('/repos',reposRoute)

export default router;
