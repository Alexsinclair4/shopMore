const auth= (req, res, next)=>{
    if(req.user){
        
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



        router.get('/allOrders', async (req, res)=>{
         const all_orders = await new orderModel.find().populate('customer_id', '-password');
         res.status(200).json(orderModel);
         {
            res.status(500).json({message:'error retrieving orders'});
         } 
        
        });
       
    }else{
        res.redirect('/login.html')
    }
}