const mongoose=require('mongoose');
const Review=require('./review');
const User=require('./user')
const Schema=mongoose.Schema;
const imageSchema=new Schema({
            url:String,
            filename:String
})
imageSchema.virtual('thumbnail').get(function(){
    return this.url.replace('/upload','/upload/w_350')
})
console.log('kevsun wjhdcbnub')
const opts = { toJSON: { virtuals: true } };

const CampgroundSchema=new Schema({
    title:String,
    images:[imageSchema],
     geometry: {
        type: {
            type: String,
            enum: ['Point'],
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    price:Number,
    image:String,
    description:String,
    location:String,
    author:{
        type:Schema.Types.ObjectId,
        ref:'User'
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:'Review'
        }
    ]
},opts)
//to delete the reviews of 
CampgroundSchema.post('findOneAndDelete',async function(doc){  
        if(doc){
            await Review.deleteMany({
                _id:{
                    $in: doc.reviews
                }
            })
        }
})
console.log("This part has been updated ")
module.exports=mongoose.model('Campground',CampgroundSchema)
