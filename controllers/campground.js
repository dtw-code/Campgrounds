const Campground=require('../models/campground');
const cloudinary = require('cloudinary').v2;
const maptilerClient = require("@maptiler/client");
maptilerClient.config.apiKey = process.env.MAPTILER_API_KEY;

module.exports.index=async (req,res)=>{
    const campgrounds=await Campground.find({});
    res.render('./campgrounds/home',{campgrounds})

}



module.exports.renderNew=async (req,res)=>{
    res.render('./campgrounds/newcampground')
}
module.exports.createNew=async (req,res,next)=>{
        console.log('the error is here')
    const {place,location,image,price,description}=req.body.campground;
    
    
    const geoData = await maptilerClient.geocoding.forward(req.body.campground.location, { limit: 1 });
    
    const camp=new Campground({
        author:req.user._id,    //we only attach the id...we pull its username later
        title:place,
        location:location,
        image:image,
        price:price,
        description:description
    })
    
    camp.geometry = geoData.features[0].geometry;
   
    camp.images=req.files.map(f =>({url:f.path,filename:f.filename}));
    
    await camp.save();
    
    
    req.flash('success','Successfully created a Campground')
     res.redirect(`/campgrounds/${camp._id}`)
  
}



module.exports.deletecamp=async (req,res)=>{
    const {id}=req.params;
    await Campground.findByIdAndDelete(id);
    req.flash('success','Successfully Deleted the Campground')
    res.redirect('/campgrounds')
}


module.exports.renderEdit=async (req,res)=>{
    const {id}=req.params;
    const camp=await Campground.findById(id);
    res.render('./campgrounds/edit',{camp})
}
module.exports.edit=async(req,res)=>{
    const {id}=req.params;
   
    console.log('this is the req.params',req.body);
     const {place,location,image,price,description}=req.body.campground;
     const camp=await Campground.findByIdAndUpdate(id,{title:place,location:location,image:image,price:price,description:description});

    const geoData = await maptilerClient.geocoding.forward(req.body.campground.location, { limit: 1 });
    camp.geometry = geoData.features[0].geometry;

     const imgs=req.files.map(f =>({url:f.path,filename:f.filename}))   //we acant directly push an entire array to an array which is why we are creating a new array imgs whose content we are spreadign out in the existing array
     camp.images.push(...imgs);  //pushes in the new images to the carousel
     if(req.body.deleteImages){
        for(let filename of req.body.deleteImages){    //deletes images from cloudinary
            cloudinary.uploader.destroy(filename)
        }
        await camp.updateOne({ $pull: {images:{filename:{$in: req.body.deleteImages}}}})   //deletes images from mongo
     }

     await camp.save();
    //  console.log(camp);
     req.flash('success','Change was Successful')
    res.redirect(`/campgrounds/${id}`)
}



module.exports.checkCamp=async (req,res)=>{
    const {id}=req.params;
    
    let camp=await Campground.findById(id).populate({
        path:'reviews',
        populate:{
            path:'author'    //like a nested populate..first we populate reviews and then author under reviews
        }
    }).populate('author');
   
    if(!camp){
        req.flash('error','No Campground Found')
        return res.redirect('/campgrounds');
    }
   console.log('hididkn')
    res.render('./campgrounds/details',{camp})
    
}