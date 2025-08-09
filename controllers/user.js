const User=require('../models/user')
module.exports.register=async(req,res)=>{
    try{
    const {username,email,password}=req.body
    const user=new User({username,email});
    const registeredUser=await User.register(user,password)   //assigns the username the hashed passoword
    req.login(registeredUser,err=>{      //this is used to automatically login user after registering  'req.login' is an inbulit feature of passport to check it
        if(err) return next(err)  //calling error midddleware
        req.flash('success','Welcome To YelpCamps')
        res.redirect('/campgrounds');
    })
    }
    catch(e){
        req.flash('error',e.message)
        res.redirect('/register')
    }
    // await promisify(req.login).call(req, registeredUser);
    

}


module.exports.loginRender=(req,res)=>{
    res.render('./users/login')
}
module.exports.login=(req,res)=>{  //using inbulid middleware of passport called as 'passport.authenticate'
    returnUrl=res.locals.returnTo || '/campgrounds'   //stores the second value of the first is empty
    req.flash('success','Welcome Back');
    
        res.redirect(returnUrl);
}

module.exports.logout=(req, res, next) => {
    req.logout(function (err) {
        if (err) {
            return next(err);
        }
        req.flash('success', 'Goodbye!');
        res.redirect('/campgrounds');
    });
}

