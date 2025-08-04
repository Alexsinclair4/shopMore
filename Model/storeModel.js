const express = require('express');
const mongoose =require('mongoose');

// Declare the schema of the Mongo model

const StoreSchema = new mongoose.Schema({
store_id:{
    type:String,
    required:true,
    unique:true,
},
 store_name:{
    type:String,
    required:true,
 },
 product_id:{
    type:mongoose.Schema.Types.ObjectId, ref:'product',
    required:true,
 },
 customer_id:{
    type:mongoose.Schema.Types.ObjectId, ref:'customer',
    required:true,
 },
 order_id:{
    type:mongoose.Schema.Types.ObjectId, ref:'order',
    required:true,
 },
 store_address:{
    type:String,
    required:true,
 },
 country:{
    type:String,
    required:true,
 },
 state:{
    type:String,
    required:true,
 },
});

//Export the model

module.export = mongoose.store('store', StoreSchema);