const Campground=require('./models/campground');
const Review=require('./models/review');
module.exports.isloggedin=(req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.returnTo=req.originalUrl   //it stores the original full url for the path from whcih it is being redirected
        req.flash('error','you must be logged in');
        
        return res.redirect('/login')  
    }
   
   next();
}

module.exports.isAuthor=async(req,res,next)=>{
    const {id}=req.params;
    const camp=await Campground.findById(id);
    if(!camp.author.equals(req.user._id)){
        req.flash('error','Not Authorised');
        return res.redirect(`/campgrounds/${id}`);
    }
    next();
}

module.exports.isReviewAuthor=async(req,res,next)=>{
    const {id,revid}=req.params;
    const review=await Review.findById(revid);
    if(!review.author.equals(req.user._id)){
        req.flash('error','Not Authorised');
        return res.redirect(`/campgrounds/${id}`);
    }
    next();
}

module.exports.storeReturnTo = (req, res, next) => {
    if (req.session.returnTo) {
        res.locals.returnTo = req.session.returnTo;
    }
    next();
}
