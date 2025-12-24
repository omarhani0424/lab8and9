const express = require("express");
const app = express();
app.use(express.json());


let products = [
  { id: 1, name: "Laptop", price: 20000 },
  { id: 2, name: "Phone", price: 12000 },
  { id: 3, name: "Headphones", price: 5000 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const productId = parseInt(req.params.id);

  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

app.post("/products", (req, res) => {
  const { name, price } = req.body;

  const newProduct = {
    id: products.length + 1,
    name,
    price
  };

  products.push(newProduct);

  res.status(204).json({
    message: "Product added successfully",
    newProduct
  });
});



app.listen(3000, () => {
  console.log("Server running on port 3000");
});
