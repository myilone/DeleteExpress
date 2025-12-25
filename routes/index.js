var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  // const user = getUser(req);
  // if (user) {
  //   console.log('User Info:', user);
  // } else {
  //   console.log('No user information found.');
  // } 
  // res.render('index', { title: user.user  || 'Guest'  }); 
  res.render('index', { title: 'Express' });
});


function getUser(req) {
  const header = req.headers['x-ms-client-principal'];
  if (!header) return null;

  const decoded = Buffer.from(header, 'base64').toString('utf-8');
  return JSON.parse(decoded);
}

module.exports = router;
