const Campground=require('../models/campground');
const Review=require('../models/review');
console.log('helooooo')
module.exports.pushReview=async (req,res)=>{
    const {id}=req.params
    const{rating,body}=req.body.review;

    if(!req.user){        //to push reviews only when logged in
        req.flash('error','You must log in first');
        return res.redirect('/login')
    }
    const camp=await Campground.findById(id)
    const review=new Review({body:body,rating:rating,author:req.user._id})
    camp.reviews.push(review)
    await review.save();
    await camp.save()
    res.redirect(`/campgrounds/${id}`)
}


module.exports.deleteReview=async(req,res)=>{
    const {id,revid}=req.params;
    await Campground.findByIdAndUpdate(id,{$pull:{reviews:revid}})
    await Review.findByIdAndDelete(revid)
    res.redirect(`/campgrounds/${id}`)

}