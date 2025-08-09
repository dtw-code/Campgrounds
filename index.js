
if (process.env.NODE_ENV !== "production") {   //COLLECTS OUR SECRET KEY FORM .ENV FOLDER WE CREATED FOR CLOUDINARY(IMAGE HANDLING)
    require('dotenv').config();
}
console.log('&&&^^^^^^^^')
const express=require('express');
const app=express();
const mongoose=require('mongoose');

const path=require('path');
app.set('views',path.join(__dirname,'views'))
app.use(express.static(path.join(__dirname, 'public')))
console.log('Static folder path:', path.join(__dirname, 'public'));


const Campground=require('./models/campground')
const Review=require('./models/review')  // importing reviews model
const methodOverride=require('method-override'); 
const ejsmate=require('ejs-mate');
const catchAsync=require('./utils/CatchAsync');  //used to add error handling from utils directory
const ExpressError=require('./utils/ExpressError')   //used for custom error handling
const Joi=require('joi')  //custom schema for error handling
const {campgroundSchema,reviewSchema}=require('./schemas.js');

const userRoutes=require('./routes/users')    //for user authentication segment
const campgroundRoutes=require('./routes/campgrounds')  //route for the campground segment
const reviewRoutes=require('./routes/reviews')  //route for the review segment


const session=require('express-session')  //for express session
const flash=require('connect-flash')  //for expresss session
const passport=require('passport');   //for authentication
const localStrategy=require('passport-local'); //for authentication

const User=require('./models/user')



app.use(methodOverride('_method'))
app.set('view engine', 'ejs');
console.log('the extension should work')
app.use(express.urlencoded({ extended: true }));
app.engine('ejs',ejsmate)

const sessionConfig={         //setting up sessions
     secret: 'thisshouldbeabettersecret',
     resave:false,
     saveUninitialized:true,
     cookie:{
        httpOnly:true,
        expires:Date.now()+1000*60*60*24*7,
        maxAge:1000*60*60*24*7
     }
}

app.use(session(sessionConfig))
app.use(flash())


app.use(passport.initialize());
app.use(passport.session())
passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
                                                                    //here the ORDER BETWEEN THE TWO PARAGRAPHS IS VERY IMPORTANT
app.use((req,res,next)=>{
    res.locals.currUser=req.user    //used to get info on the logged in user
    res.locals.success=req.flash('success');      //it is like declaring the variables 'success' and 'error' which can be accessed in ejs files via res.local
    res.locals.error=req.flash('error')
    next();
})

mongoose.connect('mongodb://127.0.0.1:27017/Camping')
.then(()=>{
    console.log('Connection Opened!!');
})
.catch(err=>{
    console.log('error!!');
})



//for authentication
app.use('/',userRoutes)


//for camgrounds
app.use('/campgrounds',campgroundRoutes)





//creating reviews platform
app.use('/campgrounds/:id',reviewRoutes)





//for invalid params
app.all(/(.*)/, (req, res, next) => {
    console.log('entering invalid param sequence')
    next(new ExpressError("page not found",404))
})

//error handling middleware
app.use((err,req,res,next)=>{
    const {message='something went wrong',statusCode=500,}=err
    console.log('entering error middleware')
    console.log(err.message)
    if(!err.message){
        err.message='something went wrong';
    }

    res.status(statusCode).render('error',{err})
})

app.listen(3000,()=>{
    console.log('server is up!!')
})



// const methodOverride=require('method-override');  //to fake a patch req
// app.use(methodOverride('_method'))
