const express = require('express');
const app = express();
const port = 1000;
const router =require('router');

app.get('/', (req, res)=>{
res.json({'message':'welcome to ShopMore'});
});

app.listen(port,(req, res)=>console.log('app running on server'));