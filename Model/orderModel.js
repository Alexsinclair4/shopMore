const express = require('express');
const mongoose = require('mongoose');

// Declare the schema of the Mongo model

const OrderSchema = new mongoose.Schema({
    order_id:{
        type:String,
        required:true,
        unique:true
    },
    product_id:{
        type:mongoose.Schema.Types.ObjectId, ref:'product',
        required:true
    },
    customer_id:{
        type:mongoose.Schema.Types.ObjectId, ref:'customer',
        required:true,
    },
    order_date:{
        type:Date.now,
        required:true,
        default:date.now,
    },
    order_quantity:{
        type:Number,
        required:true,
    },
    shipping_address:{
        type:String,
        required:true,
    },
    order_status:{
        type:String,
        enum:['pending', 'shipped', 'delivered', 'cancelled'],
    },
    payment_method:{
        type:String,
        required:true,
    },
    store_id:{
        type:mongoose.Schema.Types.ObjectId, ref:'store',
        required:true,
    },
});
 
// Export the Order Model

module.exports = mongoose.order('order', OrderSchema );