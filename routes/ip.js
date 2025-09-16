const express=require('express');
const router=express.Router();


// const checkIP=(req, res, next) => {
//     // Prefer X-Forwarded-For if present, else fallback to connection remote address
//     const xff = req.headers['x-forwarded-for'];
//     const ip = xff ? xff.split(',')[0].trim() : (req.socket.remoteAddress || req.ip);
//     console.log('Visitor IP:', ip);
//     next();
//   }
  function normalizeIp(ip) {
    if (ip.startsWith("::ffff:")) {
      return ip.substring(7);
    }
    return ip;
  }
  
  const checkIP = (req, res, next) => {
    const xff = req.headers['x-forwarded-for'];
    let ip = xff ? xff.split(',')[0].trim() : (req.socket.remoteAddress || req.ip);
    ip = normalizeIp(ip);
    console.log('Visitor IP:', ip);
    req.clientIp = ip;
    next();
  };

router.get('/ip', checkIP, (req, res) => {
  return res.send(`Success IP: ${req.clientIp}`);
});

module.exports=router;