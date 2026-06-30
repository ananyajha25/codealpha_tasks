const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(__dirname));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname,'index.html'));
});
const products = [
    {
        id: 1,
        name: "wireless Headphones",
        price: 1999
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2999
    },
    {
        id: 3,
        name: "Bluetooth Speaker",
        price: 1499
    },
    {
        id: 4,
        name: "Gaming Mouse",
        price: 899
    },
    {
        id: 5,
        name: "Power Bank",
        price: 1199
    },
    {
        id: 6,
        name: "USB Keyboard",
        price: 799
    },
    {
        id: 7,
        name: "Earbuds",
        price: 2499
    },
    {
        id: 8,
        name: "Laptop Stand",
        price: 699
    }
];
let cart = [];
app.get("/products", (req, res)=> {
    res.json(products);
});
app.get("/cart", (req, res)=> {
    res.json(cart);
});
app.get("/clear", (req, res) => {
    cart = [];
    res.send("Cart cleared");
});
app.get("/add/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const product = products.find(p => p.id == id);
    if (product){
        cart.push(product);
        res.send("Product added to cart");
    } else {
        res.send("Product not found");
    }
});
app.listen(3000, () => {
    console.log('Server running on port 3000');
});