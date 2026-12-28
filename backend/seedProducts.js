
require("dotenv").config();

const mongoose = require("mongoose");
const path = require("path");
const { pathToFileURL } = require("url");
const Product = require("./models/Product");

async function seedProducts() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB connected!");

        const productsFile = path.resolve(
            __dirname,
            "../frontend/src/products.js"
        );

        const { default: products } = await import(
            pathToFileURL(productsFile).href
        );

        await Product.insertMany(products);

        console.log(`${products.length} products added successfully!`);

    } catch (error) {
        console.log("Error adding products:", error);
    } finally {
        await mongoose.disconnect();
    }
}

seedProducts();

