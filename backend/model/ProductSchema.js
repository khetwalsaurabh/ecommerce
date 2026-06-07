const mongoose = require('mongoose');

const Products = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    material:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    originalPrice:{
        type:String,
        required:true
    },
    image1:{
        type:String,
        required:true
    },
    image2:{
        type:String,
        required:true
    },
    image3:{
        type:String,
        required:true
    },
    image4:{
        type:String,
        required:true
    },
    image5:{
        type:String,
        required:true
    },
    image6:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    }
});

const ProductModel = mongoose.model('Products',Products);
module.exports = ProductModel;