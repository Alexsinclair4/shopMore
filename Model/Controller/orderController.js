const express = require('express');
const orderModel = require('../orderModel/');
const router = require('./Router');

router.get('/createOrders', async (req, res)=>{
    // Request params from the form data

const {product_id, customer_id, order_date, order_quantity, shipping_address, order_status, payment_method, store_id } =req.body;
 
// create the order object by call on the order model

const createOrder = new orderModel({
    product_id,
    customer_id,
    order_date,
    order_quantity,
    shipping_address,
    order_status,
    payment_method,
    store_id,
});

if(createOrder){
    return res.status(201).json({message:'order created successfully'});
}
{
    return res.status(401).json({message:'could not create order'});
}
});

// All Orders

router.get('/allOrders', async (req, res)=>{
 const all_orders = await new orderModel.find().populate('customer_id', '-password');
 res.status(200).json(orderModel);
 {
    res.status(500).json({message:'error retrieving orders'});
 } 

});

// single Orders

router.post('/singleOrder/:orderId', async (req, res)=>{
    const orderId = req.params.orderId;
    const single_order = await new orderModel.findById(orderId).populate('order_id', 'customer_id', '-password');
    if(single_order){
    res.status(200).json(orderModel);
    }
    {
        res.status(500).json({message:'error retrieving orders'});
    }
});

// Delete Order

router.delete('/orders/:orderId', async (req, res)=>{
    const orderId = req.params.orderId;
    const deleteOrder = await orderModel.findByIdAndDelete(orderId);
    if(!deleteOrder){
        return res.status(404).json({message:'order not found'});
    }
    {
        res.status(200).json({message:'order deleted successfully'});
    }
    {
        res.status(500).json({message:'error deleting order'});
    }
});

 // Update order

  
router.patch('/orders/:orderId', async (req, res)=>{
    const orderId = req.params.orderId;
    const updateOrder = await orderModel.findByIdAndUpdate(orderId, req.body,{new:true,});
    if(!updateOrder){
        return res.status(404).json({message:'order not found'});
    }
    {
        res.status(200).json(updateOrder);
    }
});

module.exports = router;