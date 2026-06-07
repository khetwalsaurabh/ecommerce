const ProductModel = require('../model/ProductSchema');
const AllProductModel = require('../model/AllproductSchema');
const UserRegisterModel = require('../model/userRegister');
const bcrypt = require('bcrypt');
const jwtToken = require('jsonwebtoken');
const { sendVerificationEmail, sendWelcomeEmail } = require('../middleware.js/otp/mail');


// All product api
const createAllProduct = async (req, res) => {
    try {
        const {
            name,
            material,
            price,
            originalPrice,
            description
        } = req.body;

        // Extract image file paths
        const image1 = req.files.image1?.[0]?.path || "";
        const image2 = req.files.image2?.[0]?.path || "";
        const image3 = req.files.image3?.[0]?.path || "";
        const image4 = req.files.image4?.[0]?.path || "";
        const image5 = req.files.image5?.[0]?.path || "";
        const image6 = req.files.image6?.[0]?.path || "";

        const product = new AllProductModel({
            name,
            material,
            price,
            originalPrice,
            description,
            image1,
            image2,
            image3,
            image4,
            image5,
            image6
        });

        await product.save();
        res.status(200).json({ message: "All Product created successfully" });
    } catch (err) {
        console.error("Product creation error:", err);
        res.status(500).json({ message: "All Product creation failed" });
    }
};

const GetAllProduct = async (req, res) => {
    try {
        const getProduct = await AllProductModel.find();
        res.status(200).json(getProduct);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "All Product getting error" });
    }
}

const AllProductDetails = async (req, res) => {
    try {
        const { id } = req.params
        const getProduct = await AllProductModel.findById(id)
        res.status(200).json(getProduct);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Product getting error" });
    }
}

const getAllproductForEdit = async (req, res) => {
    try {
        const { id } = req.params;
        const getProduct = await AllProductModel.findById(id);
        res.status(200).json(getProduct);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Product getting error" });
    }
}

const EditAllproduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = { ...req.body };

        // Attach uploaded image paths
        if (req.files) {
            for (let i = 1; i <= 6; i++) {
                const field = `image${i}`;
                if (req.files[field]) {
                    updatedData[field] = `uploads/${req.files[field][0].filename}`;
                }
            }
        }

        const updatedProduct = await AllProductModel.findByIdAndUpdate(id, updatedData, {
            new: true,
        });

        res.status(200).json(updatedProduct);
    } catch (err) {
        console.error("Edit Internal error:", err);
        res.status(500).json({ error: "Edit Internal error", details: err.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProduct = await AllProductModel.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (err) {
        console.error("Delete Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};





// create home products api
const createHomeProduct = async (req, res) => {
    try {
        const {
            name,
            material,
            price,
            originalPrice,
            description
        } = req.body;

        // Extract image file paths
        const image1 = req.files.image1?.[0]?.path || "";
        const image2 = req.files.image2?.[0]?.path || "";
        const image3 = req.files.image3?.[0]?.path || "";
        const image4 = req.files.image4?.[0]?.path || "";
        const image5 = req.files.image5?.[0]?.path || "";
        const image6 = req.files.image6?.[0]?.path || "";

        const product = new ProductModel({
            name,
            material,
            price,
            originalPrice,
            description,
            image1,
            image2,
            image3,
            image4,
            image5,
            image6
        });

        await product.save();
        res.status(200).json({ message: "Product created successfully" });
    } catch (err) {
        console.error("Product creation error:", err);
        res.status(500).json({ message: "Product creation failed" });
    }
};


const GetLimitProduct = async (req, res) => {
    try {
        const getProduct = await ProductModel.find().limit(4);
        res.status(200).json(getProduct);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Product getting error" });
    }
}


const ProductDetails = async (req, res) => {
    try {
        const { id } = req.params
        const getProduct = await ProductModel.findById(id)
        res.status(200).json(getProduct);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Product getting error" });
    }
}

const getHomeproductForEdit = async (req, res) => {
    try {
        const { id } = req.params;
        const getProduct = await ProductModel.findById(id);
        res.status(200).json(getProduct);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Product getting error" });
    }
}

const EditHomeproduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = { ...req.body };

        // Attach uploaded image paths
        if (req.files) {
            for (let i = 1; i <= 6; i++) {
                const field = `image${i}`;
                if (req.files[field]) {
                    updatedData[field] = `uploads/${req.files[field][0].filename}`;
                }
            }
        }

        const updatedProduct = await ProductModel.findByIdAndUpdate(id, updatedData, {
            new: true,
        });

        res.status(200).json(updatedProduct);
    } catch (err) {
        console.error("Edit Internal error:", err);
        res.status(500).json({ error: "Edit Internal error", details: err.message });
    }
};

const deleteHomeProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedProduct = await ProductModel.findByIdAndDelete(id);

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({ message: "Product deleted successfully" });
    } catch (err) {
        console.error("Delete Error:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

// users api

const getUserDetail = async (req, res) => {
    try {

        const user = await UserRegisterModel.find();
        res.status(200).json(user);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internel error" });
    }
}




// // /////////////////////////////////////////////////////////////////////////////////////////////////
// Authentication api
// Register api

const Register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({ error: "All Fields are required" })
        }

        const existingUser = await UserRegisterModel.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ messgae: "Email is alredy Exists" });
        }

        // hash code
        const hashedpassword = await bcrypt.hash(password, 10)
        const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();

        const user = new UserRegisterModel({
            username,
            email,
            password: hashedpassword,
            verificationToken,
            verificationTokenExpiredAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
            isVerified: false,
            role: role || 'user'
        })

        await user.save();

        await sendVerificationEmail(user.email, verificationToken);

        return res.status(200).json({ message: "User created successfully" })

    } catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Registeration Error" })
    }

}

const VerifyEmail = async (req, res) => {

    const { verifyEmail } = req.body; // here is the OTP code

    console.log('Received OTP:', verifyEmail);

    // find user by verification token (otp)
    const user = await UserRegisterModel.findOne({
        verificationToken: verifyEmail,
        verificationTokenExpiredAt: { $gt: new Date() } //  check if it is not expired
    });

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "Invalid or expired verification code"
        });
    }

    if (user.isVerified) {
        return res.status(400).json({
            success: false,
            message: "User already verified"
        });
    }


    user.isVerified = true;
    user.verificationToken = null;
    user.verificationTokenExpiredAt = null;
    await user.save();


    try {
        await sendWelcomeEmail(user.email, user.userName);
        console.log('Welcome email sent to:', user.email);
    } catch (error) {
        console.error('Error sending welcome email:', error);

    }

    return res.json({
        success: true,
        message: "Email verified successfully"
    });
};



const Login = async (req, res) => {

    try {

        const { email, password } = req.body;
        const errorMsg = 'Auth failed: email or password is wrong';

        const user = await UserRegisterModel.findOne({ email });
        if (!user) {
            return res.status(403).json({ message: errorMsg, success: false });
        }

        const isPassword = await bcrypt.compare(password, user.password);
        if (!isPassword) {
            return res.status(403).json({ message: errorMsg, success: false });
        }

        const token = jwtToken.sign(
            { email: user.email, _id: user._id, username: user.username, role: user.role },
            process.env.JWT_SECRET_Key,
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: "Login Success",
            success: true,
            jwtToken: token,
            email,
            name: user.username,
            role: user.role
        })

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "Internal server error", success: false });
    }

}





module.exports = {
    createHomeProduct, GetLimitProduct, GetAllProduct, ProductDetails, createAllProduct, AllProductDetails,
    Register, Login, VerifyEmail, getAllproductForEdit, EditAllproduct, deleteProduct, EditHomeproduct, deleteHomeProduct, getHomeproductForEdit, getUserDetail
};