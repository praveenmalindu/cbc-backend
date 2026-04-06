import Product from "../models/product.js";
import { isAdmin } from "./userController.js";

export async function getProducts(req, res) {

    try{
        if(isAdmin(req)){
           const products = await Product.find()
           res.json(products);
        }else{
            const products = await Product.find({isAvailable : true});
            res.json(products);
        }

    }catch(err){
        res.json({
            massage : "failed to get products",
            error : err
            
        })
    }


}

export function saveProduct(req, res) {

    if(!isAdmin(req)){
        res.status(403).json({
            massage : "You are not Authorized to add a product"
        })
        return
    }

    const product = new Product(
        req.body
    );

    product
        .save()
        .then(() => {
            res.json({ 
                message: "Product added successfully" 
            });
        })
        .catch(() => {
            res.json({ 
                message: "Error adding product" 
            });
    });
}

export async function deleteProduct(req, res) {
    if(!isAdmin(req)){
        res.status(403).json({
            massage : "You are not Authorized to delete a product"
        })
        return
    }

    try{
        await Product.deleteOne({productId : req.params.productId})
        res.json({
            massage : "Product deleted successfully"
        })
    }catch(err){
        res.status(500).json({
            massage : "Failed to delete product",
            error : err

        })
    }
}

