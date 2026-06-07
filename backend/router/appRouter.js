const express = require("express");
const { createHomeProduct, GetLimitProduct, ProductDetails, GetAllProduct, createAllProduct, AllProductDetails, Register, Login, VerifyEmail, getAllproductForEdit, EditAllproduct, deleteProduct, deleteHomeProduct, EditHomeproduct, getHomeproductForEdit, getUserDetail } = require("../controllers/appControllers");
const upload = require("../middleware.js/multerConfig");
const router = express.Router();


router.post('/createAllProduct', upload.fields([
    { name: "image1" },
    { name: "image2" },
    { name: "image3" },
    { name: "image4" },
    { name: "image5" },
    { name: "image6" },
  ]) , createAllProduct);
router.get('/getAllProduct/:id', AllProductDetails);
router.get('/getAllProduct', GetAllProduct);
router.get('/getproductforedit/:id', getAllproductForEdit);
router.put('/editAllproduct/:id', upload.fields([
    { name: 'image1' },
    { name: 'image2' },
    { name: 'image3' },
    { name: 'image4' },
    { name: 'image5' },
    { name: 'image6' },
]), EditAllproduct);
router.delete('/deleteProduct/:id', deleteProduct);

router.post('/createProduct', upload.fields([
    { name: "image1" },
    { name: "image2" },
    { name: "image3" },
    { name: "image4" },
    { name: "image5" },
    { name: "image6" },
  ]) , createHomeProduct);

router.get('/getProduct', GetLimitProduct);
router.get('/productDetails/:id', ProductDetails);

// home product api
router.get('/gethomeproductforedit/:id', getHomeproductForEdit);
router.put('/edithomeproduct/:id', upload.fields([
    { name: 'image1' },
    { name: 'image2' },
    { name: 'image3' },
    { name: 'image4' },
    { name: 'image5' },
    { name: 'image6' },
]), EditHomeproduct);
router.delete('/deletehomeProduct/:id', deleteHomeProduct);


// user register route
router.post('/registerUser', Register);
router.post('/userLogin', Login);
router.post('/otpverify', VerifyEmail);

// get user routes
router.get('/getuserDetail', getUserDetail);


module.exports = router;



