const express=require('express');
const router=express.Router();


const {storage}=require('../cloudinary')   //automatically searches for index.js
const multer  = require('multer')       //used to take in image upload
const upload = multer({storage})   //used to take in image upload

const mongoose=require('mongoose');
const path=require('path');
const Campground=require('../models/campground');
const methodOverride=require('method-override'); 
const ejsmate=require('ejs-mate');
const catchAsync=require('../utils/CatchAsync');  //used to add error handling from utils directory
const ExpressError=require('../utils/ExpressError')   //used for custom error handling
const Joi=require('joi')  //custom schema for error handling
const {campgroundSchema}=require('../schemas.js');
const campground = require('../models/campground');
const {isloggedin,isAuthor}=require('../middleware')   //custom middleware route to check logged in
const campgrounds=require('../controllers/campground');



mongoose.connect('mongodb://127.0.0.1:27017/Camping')
.then(()=>{
    console.log('Connection Opened!!');
})
.catch(err=>{
    console.log('error!!');
})


const validateSchema=(req,res,next)=>{    //joi validation for campground forms
        
    const {error}=campgroundSchema.validate(req.body)
    if(error){
      const msg=error.details.map(el => el.message).join(',')
      throw new ExpressError(msg,400)
    }
    else{
        next();
    }
}


//homepage
router.get('/',catchAsync(campgrounds.index));

console.log('pls validate the schema')
//creayte new campgoround
router.get('/new',isloggedin,campgrounds.renderNew)
router.post('/',upload.array('images'),validateSchema,catchAsync(campgrounds.createNew))



//deleting
router.delete('/:id',isloggedin,isAuthor,campgrounds.deletecamp)

//edit
router.get('/:id/edit',isloggedin,isAuthor,campgrounds.renderEdit)
router.patch('/:id',upload.array('images'),validateSchema,catchAsync(campgrounds.edit))

 
//check a  cammpground
router.get('/:id',catchAsync(campgrounds.checkCamp))
module.exports=router;