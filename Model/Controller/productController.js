const express = require('express');
const product =require('../productModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const router =require('./Router');


router.post('/upload_product', async (req, res)=>{
    // upload product

    const { product_name, product_quantity, product_category, product_price, store_id} = req.body;
    const upload_product= new product({
        product_name,
        product_quantity,
        product_category,
        product_price,
        product_price,
        store_id
    });
    if(upload_product){
    return res.status(200).json({message:'product uploaded successfully'});
}
{
    return res.status(400).json({message:'failed to upload'});
}
});

router.get('/all_product', async (req, res)=>{
    // All products
    const all_product=  await new product.find();
    if(all_product){
        return res.status(201).json(product);
    }
    {
        return res.status(400).json({message:'no product found'});
    }

});

router.post('/single_product', async (req, res)=>{
    // Single product
    const product_id = req.params.product_id
    const single_product = await new product.findById(product_id)
    if (!single_product){
        return res.status(400).json({message:'no product found'});
    }
    {
        return res.status(200).json(single_product);
    }
});

router.delete('/delete_product', (req, res) => {
    // delete product
    const product_id = req.params.product_id;
    const delete_product = new product.findByIdAndDelete(product_id);
    if(delete_product){
        return res.status(200).json({message:'product deleted successfully'});
    }
    {
        return res.status(400).json({message:'could not delete product'});
    }
});

router.patch('/update_product', async (req, res)=>{
    // update products
    const product_id=req.params.product_id
    const update_product= await new product.findByIdAndUpdate(product_id);
    if(update_product){
        return res.status(200).json({message:'product updated successfully'});
    }
    {
        return res.status(400).json({message:'upload failed'});
    }
});