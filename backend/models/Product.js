
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    images: {
        type: [String],
        default: []
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    ingredients: {
        type: String,
        default: ""
    },
    usage: {
        type: String,
        default: ""
    },
    benefits: {
        type: [String],
        default: []
    },
    rating: {
        type: Number,
        default: 0
    },
    reviewCount: {
        type: Number,
        default: 0
    },
    reviews: {
        type: Array,
        default: []
    }
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
