const mongoose=require('mongoose')
const Schema=mongoose.Schema;
const passport=require('passport');
const passportLocalMongoose=require('passport-local-mongoose')

const userSchema= new Schema({
    email:{
        type:String,
        required:true,
        unique:true
    }
});
console.log('this is user schema!!')
userSchema.plugin(passportLocalMongoose);  //automatically adds username and password domains to userSchema with some special functions
module.exports=mongoose.model('User',userSchema);