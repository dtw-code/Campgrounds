const express=require('express');
const router=express.Router({mergeParams:true});
const Review=require('../models/review')  // importing reviews model

const mongoose=require('mongoose');
const path=require('path');
const Campground=require('../models/campground');
const catchAsync=require('../utils/CatchAsync');  //used to add error handling from utils directory
const ExpressError=require('../utils/ExpressError')   //used for custom error handling
const Joi=require('joi')  //custom schema for error handling
const {reviewSchema}=require('../schemas.js');
const {isloggedin,isAuthor,isReviewAuthor}=require('../middleware');
const reviews=require('../controllers/reviews');     //to connect to controller folder



mongoose.connect('mongodb://127.0.0.1:27017/Camping')
.then(()=>{
    console.log('Connection Opened!!');
})
.catch(err=>{
    console.log('error!!');
})

const validateReview=(req,res,next)=>{    //joi validation for review forms
    const {error}=reviewSchema.validate(req.body)
    if(error){
      const msg=error.details.map(el => el.message).join(',')
      throw new ExpressError(msg,400)
    }
    else{
        next();
    }
}


router.post('/reviews',validateReview,isloggedin,catchAsync(reviews.pushReview))

//deleting a review
router.delete('/reviews/:revid',isloggedin,isReviewAuthor,catchAsync(reviews.deleteReview))
module.exports=router