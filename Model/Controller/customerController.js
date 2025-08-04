const express = require('express');
const customerModel = require('../customerModel');
const bcrypt =require('bcrypt');
const router = express.Router();
const jwt = require('jsonwebtoken');

router.post('/register', async(req, res)=>{
    // Request Model params and destructure
const {fullname, email, mobile, password, address,} = req.body;

// find if the email exist
const emailExist = await customerModel.findOne({email});
if(emailExist){
    return res.status(400).json({message:'customer already exist'});
}
{
 // Hashing of the password
const hashed_pass = await bcrypt.hash(password, 10);
 // saving Customer details
const newCustomer = new customerModel({
    fullname,
    email,
    mobile,
    address,
    password:hashed_pass,
});
await newCustomer.save();
res.status(201).json({message:'customer registered successfully'});
}{
    res.status(500).json({message:'server error'});
}
});

router.post('/login', async (req, res)=>{
    // customer login
const credentials = {email, password}
const correct_credentials= await credentials.findOne({email});
if(!correct_credentials){
    return res.status(400).json({message:'invalid email'});
}
// compare password
const valid_pass = await bcrypt.compare(password, credentials.password);
if(!valid_pass){
    return res.status(401).json({message:'invalid password or email'});
}

// Generate jwt token
const token = jwt.sign({customer_id:customer_id},ProcessingInstruction.env.SECRET_KEY,{
    expiresIn:'1h',
});
res.status(200).json({token});
{
    res.status(500).json({message:'server error'})
}
});

router.get('/allcustomers', async (req, res) => {
    // All customers
    const customers = await customerModel.find().select('-password');
    res.status(200).json('customers');
    {
        res.status(500).json({message:'error retrieving customers'});
    }
});

  // delete customer

router.delete('/delete_customer/:customer_id', async (req, res)=>{
 const user_id = re.params.customer_id
 const single_user = await customerModel.findByIdAndDelete('user_id');
 if(single_user){
    return res.status(201).json({message:'Customer deleted successfully'});
 }
 {
    return res.stauts(400).json({message:'could not delete customer'})
 }
});

// single customer

router.post('/single_customer/:customer_id', async (req, res)=>{
 const user_id = re.params.customer_id
 const single_customer = await customerModel.findById('user_id').select('-password');
 if(single_customer){
    return res.status(201).json(single_customer);
 }
 {
    return res.stauts(400).json({message:'customer cannot be found'});
 }
});

// Update customer

router.patch('/update_customer/:customer_id', async (req, res)=>{
 const customer_id = req.params.customer_id
 const update_customer = await customerModel.findByIdAndUpdate(customer_id, req.body,{new:true,});
 if(update_customer){
    return res.status(201).json(update_customer);
 }
 {
    return res.stauts(400).json({message:'customer cannot be found'});
 }
});
module.exports = router;
