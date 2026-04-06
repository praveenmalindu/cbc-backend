import mangoose from "mongoose";

const productSchema= mangoose.Schema({
    productId : {
        type : String,
        required : true,
        unique : true
    },
    name :{
        type : String,
        required : true
    },
    altNames:[
        {type : String}
    ],
    description : { 
        type : String,
        required : true
    },
    images : [
        {type : String}
    ],
    labelledPrice : {
        type : Number,
        required : true
    },
    price : {
        type : Number,
        required : true
    },
    stock : {
        type : Number,
        required : true
    },
    isAvailable : {
        type : Boolean,
        required : true,
        default : true
    },
    
})

const Product = mangoose.model("products", productSchema);

export default Product;