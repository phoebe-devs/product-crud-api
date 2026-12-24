const express = require("express");
const app = express();
app.use(express.json());

let products = [];
app.get("/products",(req,res) => {
    res.json(products);
})

app.get("/products/:id", (req,res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message:"Product not found"
        });
    }
res.json(product);
});
const PORT = 3000;
app.post("/products", (req, res) => {
    const { name, price, category} = req.body;
    if (!name || price === undefined || !category) {
        return res.status(400).json ({
                message: "Please provide name, price and category"
    });
    }

    const newProduct = {
        id: Date.now(),
        name,
        price,
        category
    };

    products.push(newProduct);

    res.status (201).json({
        message: "Product created successfully",
        product: newProduct
    });
});

app.put("/products/:id", (req,res) => {
    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json ({
            message: "product not found"
        });
    }
   const { name, price, category } = req.body;
   
   product.name = name;
   product.price = price;
   product.category = category;

   res.json ({
    message: "product updated successfully",
    product
   });
});

app.delete("/products/:id", (req,res) => {
    const id = Number(req.params.id);

    const index = products.findIndex(p=> p.id ===id);

    if (index === -1) {
        return
        res.status(404).json({
            message: "Product not found"
        });
    }
    products.splice(index, 1);
    res.json({
        message: "Product deleted successfully"
    });
});
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
