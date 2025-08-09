const express=require('express');
const router=express.Router();
const User=require('../models/user')
const passport=require('passport');
const catchAsync=require('../utils/CatchAsync');  //used to add error handling from utils directory
const user=require('../controllers/user');     //to connect to controller folder


//for registering A user
router.get('/register',(req,res)=>{
    res.render('users/register')
})

router.post('/register',catchAsync(user.register))

//for logging in

const { storeReturnTo } = require('../middleware');

router.get('/login',user.loginRender)
router.post('/login',storeReturnTo,passport.authenticate('local',{failureFlash:true,failureRedirect:'/login'}),user.login)


//for logout
router.get('/logout', user.logout);
module.exports=router