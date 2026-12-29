
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const emailjs = require("@emailjs/nodejs");
const crypto = require("crypto");

const User = require("./models/User");
const Product = require("./models/Product");
const Cart = require("./models/Cart");
const Order = require("./models/Order");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (Netlify-compatible)
let connectionPromise = null;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGODB_URI)
            .then(() => {
                console.log("MongoDB connected successfully!");
            })
            .catch((error) => {
                connectionPromise = null;
                throw error;
            });
    }

    await connectionPromise;
};

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB connection error:", error);

        res.status(503).json({
            message: "Database connection failed. Please try again."
        });
    }
});

// Test Route
app.get("/", (req, res) => {
    res.send("URVORA backend is running!");
});

// Signup API
app.post("/api/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Please fill in all fields."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "Account created successfully!",
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        console.log("Signup error:", error);

        res.status(500).json({
            message: "Server error. Please try again."
        });
    }
});

// Login API
app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(400).json({
                message: "Account not found. Please sign up first."
            });
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return res.status(400).json({
                message: "Incorrect password. Please try again."
            });
        }

        res.status(200).json({
            message: "Login successful!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.log("Login error:", error);

        res.status(500).json({
            message: "Server error. Please try again."
        });
    }
});

// Forgot Password API
app.post("/api/forgot-password", async (req, res) => {
    let user;

    try {
        const email = req.body.email?.trim().toLowerCase();

        if (!email) {
            return res.status(400).json({
                message: "Please enter your email address."
            });
        }

        user = await User.findOne({ email });

        const successMessage =
            "If an account exists with this email, a password reset link has been sent.";

        if (!user) {
            return res.status(200).json({
                message: successMessage
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        const hashedToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordToken = hashedToken;
        user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

        await user.save();

        const resetLink =
            `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

        await emailjs.send(
            process.env.EMAILJS_SERVICE_ID,
            process.env.EMAILJS_TEMPLATE_ID,
            {
                to_email: user.email,
                user_name: user.name,
                reset_link: resetLink
            },
            {
                publicKey: process.env.EMAILJS_PUBLIC_KEY,
                privateKey: process.env.EMAILJS_PRIVATE_KEY
            }
        );

        return res.status(200).json({
            message: successMessage
        });

    } catch (error) {
        console.log("Forgot password error:", error);

        if (user) {
            user.resetPasswordToken = null;
            user.resetPasswordExpires = null;
            await user.save().catch(console.error);
        }

        return res.status(500).json({
            message: "Unable to send reset email. Please try again."
        });
    }
});

// Reset Password API
app.post("/api/reset-password", async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        if (!token || !newPassword) {
            return res.status(400).json({
                message: "Please provide the token and new password."
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long."
            });
        }

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: { $gt: Date.now() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Reset link is invalid or has expired."
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;
        user.resetPasswordToken = null;
        user.resetPasswordExpires = null;

        await user.save();

        return res.status(200).json({
            message: "Password reset successfully! You can now log in."
        });

    } catch (error) {
        console.log("Reset password error:", error);

        return res.status(500).json({
            message: "Server error. Please try again."
        });
    }
});

// GET All Products API
app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(products);

    } catch (error) {
        console.log("Products error:", error);

        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
});

// GET User's Cart API
app.get("/api/cart/:userId", async (req, res) => {
    try {
        const cart = await Cart.findOne({
            userId: req.params.userId
        }).populate("items.productId");

        if (!cart) {
            return res.status(200).json({
                items: []
            });
        }

        res.status(200).json(cart);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching cart",
            error: error.message
        });
    }
});

// ADD Product to Cart API
app.post("/api/cart", async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;
        const addQuantity = Number(quantity) || 1;

        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required"
            });
        }

        if (!Number.isInteger(addQuantity) || addQuantity < 1) {
            return res.status(400).json({
                message: "Quantity must be a positive whole number."
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                items: []
            });
        }

        const existingItem = cart.items.find(
            item => item.productId.toString() === productId
        );

        if (existingItem) {
            existingItem.quantity += addQuantity;
        } else {
            cart.items.push({
                productId,
                quantity: addQuantity
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Product added to cart successfully",
            cart
        });

    } catch (error) {
        console.log("Add to cart error:", error);

        res.status(500).json({
            message: "Error adding product to cart",
            error: error.message
        });
    }
});

// UPDATE Cart Quantity API
app.put("/api/cart", async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        if (!userId || !productId || quantity === undefined) {
            return res.status(400).json({
                message: "User ID, Product ID and quantity are required."
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1."
            });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found."
            });
        }

        const item = cart.items.find(
            item => item.productId.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Product not found in cart."
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.status(200).json({
            message: "Cart quantity updated successfully!",
            cart
        });

    } catch (error) {
        console.log("Update cart error:", error);

        res.status(500).json({
            message: "Error updating cart",
            error: error.message
        });
    }
});

// REMOVE Product from Cart API
app.delete("/api/cart", async (req, res) => {
    try {
        const { userId, productId } = req.body;

        if (!userId || !productId) {
            return res.status(400).json({
                message: "User ID and Product ID are required."
            });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found."
            });
        }

        const initialLength = cart.items.length;

        cart.items = cart.items.filter(
            item => item.productId.toString() !== productId
        );

        if (cart.items.length === initialLength) {
            return res.status(404).json({
                message: "Product not found in cart."
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Product removed from cart successfully!",
            cart
        });

    } catch (error) {
        console.log("Remove cart error:", error);

        res.status(500).json({
            message: "Error removing product from cart",
            error: error.message
        });
    }
});

// CREATE Order API
app.post("/api/orders", async (req, res) => {
    try {
        const {
            userId,
            items,
            totalAmount,
            shippingAddress,
            paymentMethod,
            coupon,
            discount,
            deliveryCharges
        } = req.body;

        if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
            return res.status(400).json({
                message: "Valid user ID is required."
            });
        }

        if (!shippingAddress || !shippingAddress.trim()) {
            return res.status(400).json({
                message: "Shipping address is required."
            });
        }

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Your order must contain at least one product."
            });
        }

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found."
            });
        }

        const orderItems = items.map(item => ({
            productId: String(item.id || item.productId || ""),
            name: item.name,
            image: item.image || "",
            quantity: Number(item.quantity),
            price: Number(item.price)
        }));

        const invalidItem = orderItems.some(item =>
            !item.name ||
            !Number.isInteger(item.quantity) ||
            item.quantity < 1 ||
            !Number.isFinite(item.price) ||
            item.price < 0
        );

        if (invalidItem) {
            return res.status(400).json({
                message: "Invalid product details in your order."
            });
        }

        const finalAmount = Number(totalAmount);

        if (!Number.isFinite(finalAmount) || finalAmount < 0) {
            return res.status(400).json({
                message: "Invalid order amount."
            });
        }

        const newOrder = new Order({
            userId,
            items: orderItems,
            totalAmount: finalAmount,
            shippingAddress: shippingAddress.trim(),
            paymentMethod: paymentMethod || "Cash on Delivery",
            coupon: coupon || "",
            discount: Number(discount) || 0,
            deliveryCharges: Number(deliveryCharges) || 0
        });

        await newOrder.save();

        res.status(201).json({
            message: "Order placed successfully!",
            order: newOrder
        });

    } catch (error) {
        console.log("Create order error:", error);

        res.status(500).json({
            message: "Error creating order",
            error: error.message
        });
    }
});

// Start Server locally or export for Netlify
if (require.main === module) {
    connectDB()
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server is running on port ${PORT}`);
            });
        })
        .catch(error => {
            console.error("Unable to start server:", error);
            process.exit(1);
        });
}

module.exports = app;
