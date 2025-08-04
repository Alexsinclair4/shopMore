const express =require('express');
const mongoose= require('mongoose');

// Declare the schema of the Mongo model

const ProductSchema = mongoose.Schema({
 product_id:{
    type:String,
    required:true,
    unique:true,
 },
 product_name:{
    type:String,
    required:true,
 },
 product_quantity:{
    type:Number,
    required:true,
 },
 product_category:{
    type:String,
    required:true,
 },
 product_price:{
    type:Number,
    required:true,
 },
 store_id:{
    type:mongoose.Schema.Types.ObjectId, ref:'store',
    required:true,
 },
});

//Export the model
module.exports = mongoose.product('product', productSchema);