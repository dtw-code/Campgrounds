const mongoose=require('mongoose');
const Campground=require('../models/campground');
const cities=require('./cities.js');
const {descriptors,places}=require('./seedhelper');
mongoose.connect('mongodb://127.0.0.1:27017/Camping')
.then(()=>{
    console.log('Connection Opened!!');
})
.catch(err=>{
    console.log('error!!');
})
const random =(arr)=>Math.floor(Math.random()*arr.length);
console.log('ít is piece of !!!!!!!!!!!!!!!!******')
const seedDb=async()=>{
    await Campground.deleteMany();
    for(let i=0;i<50;i++){
        let rand=Math.floor(Math.random()*cities.length);
        const randomcity=cities[rand];
        const price=Math.floor(Math.random()*5000)+1000;
        const camp=new Campground({
            location:` ${randomcity.city} , ${randomcity.state}`,
            title: `${descriptors[random(descriptors)]} ${places[random(places)]}`,
            image:`https://picsum.photos/400?random=${Math.random()}`,
            description:"Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa tempore qui pariatur minus, totam impedit consequuntur optio aut, maiores id corporis corrupti inventore ratione.",
            price:price,
            geometry: {
                type: "Point",
                coordinates: [
                    randomcity.longitude,
                    randomcity.latitude
                ]
            },
            author:'688689d8a68e7106886d0aa0',
            images: [
                {
                    url: 'https://res.cloudinary.com/dk6e7wafj/image/upload/v1754451475/YelpCamp/fih2orpu4nua9ajgzauo.jpg',
                    filename: 'YelpCamp/fih2orpu4nua9ajgzauo',
                },
                {
                    url: 'https://res.cloudinary.com/dk6e7wafj/image/upload/v1754451475/YelpCamp/aozksyh0rvola6bj3wq5.jpg',
                    filename: 'YelpCamp/aozksyh0rvola6bj3wq5',
                },
                {
                    url: 'https://res.cloudinary.com/dk6e7wafj/image/upload/v1754451476/YelpCamp/h77kzlz21dabs6aeknkh.jpg',
                    filename: 'YelpCamp/h77kzlz21dabs6aeknkh',
                }

            ]

            

        })
        await camp.save();
    }
    
}
seedDb()
.then(()=>{
    console.log('it worked')
})