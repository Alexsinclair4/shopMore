const express = require('express');
const storeModel =require('../storeModel');
const router = require('./Router');


router.post('/create_store', async (req, res)=>{
    // create store
const {store_id, store_name, product_id, customer_id, order_id, store_address, country, state}= req.body;
const store = await new storeModel({
    store_id,
    store_name,
    product_id,
    customer_id,
    order_id,
    store_address,
    country,
    state
});
if(store){
    return res.status(200).json({message:'new store created'});
}
{
    return res.status(400).json({message:'could not create store'});
}
});

router.get('/all_stores', async (req, res)=>{
    // All store
    const all_stores = await new storeModel.find(); 
    if(all_stores){
        return res.status(200).json(all_stores);
    }
    {
        return res.status(400).json({message:'could not create store'});
    }
});

router.post('/single_store', async (req, res)=>{
    // single store
    const one_store = req.params.store_id;
    const single_store = await new storeModel.findById(one_store);
    if(single_store){
        return res.status(200).json({message:'store created'})
    }
    {
        return res.status(400).json({message:'failed to create store'});
    }
});

router.delete('/delete_store', async (req, res)=>{
    // delete store
    const singlestore =req.params.store_id;
    const deleted_store= await new storeModel.findByIdAndDelete(singlestore);
    if(deleted_store){
        return res.status(200).json('store deleted');
    }
    {
        return res.status(400).json('could not delete store');
    }
});

router.patch('/update_stores', async (req, res)=>{
    const store_id = req.params.store_id;
    const update_store = await new storeModel.findByIdAndUpdate(store_id);
    if(update_store){
        return res.status(200).json({message:'store updated successfully'});
    }
    {
        return res.status(400).json({message:'failed to update'});
    }
});
