import React from "react"
import Header from "./components/header"
import Footer from "./components/footer"
import Home from "./components/home"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import MainLayout from "./components/MainLayout"
import DashboardData from "./components/Dashboard/dashboardData"
// import AddProducts from "./components/Dashboard/AddHomeProduct"
import ProductDetail from "./components/ProductDetail"
import ShopAllproduct from "./components/shop"
import HomePRoducts from "./components/Dashboard/Home_Products"
import AddAllproducts from "./components/Dashboard/AddAllProduct"
import AddHomeProducts from "./components/Dashboard/AddHomeProduct"
import All_Product from "./components/Dashboard/All_Product"
import GetAllProductDetail from "./components/getAllproductDetail"
import Cart from "./components/Cart"
import Register from "./components/Authentication/Register"
import Login from "./components/Authentication/login"
import Verifymail from "./components/Authentication/verifiemail"
import PrivateRoute from "./components/PrivateRoute"
import EditAllproduct from "./components/Dashboard/editAllproduct"
import EditHomeproduct from "./components/Dashboard/editHomeproduct"
import Users from "./components/Dashboard/user"



function App() {


  return (
    <>
     
    <Router>
      <Routes>

        {/* Routes with header/footer */}
        <Route element={<MainLayout />}>
        <Route path="/" element={<Home />}/>
        <Route path="/productDetails/:id" element={<ProductDetail />} />
        <Route path="/shopallproduct" element={<ShopAllproduct />}/>
        <Route path="/getallproductdetail/:id" element={<GetAllProductDetail />}/>
        <Route path="/cart" element={<Cart />} />
        <Route path="/userRegister" element={<Register />}/>
        <Route path="/userLogin" element={<Login />}/>
        <Route path="/verifyEmail" element={<Verifymail />}/>
        
        </Route>

        {/* Dashboard routes */}
        <Route path="/dashboardData" element={<PrivateRoute> <DashboardData /></PrivateRoute>}>
        <Route path="/dashboardData/product" element={<AddHomeProducts />} />
        <Route path="/dashboardData/homeProducts" element={<HomePRoducts />} />
        <Route path="/dashboardData/addAllproducts" element={<AddAllproducts />} />
        <Route path="/dashboardData/all-products" element={<All_Product />} />
        <Route path="/dashboardData/editAllproduct/:id" element={<EditAllproduct />}/>  
        <Route path="/dashboardData/editHomeproduct/:id" element={<EditHomeproduct />}/>  
        <Route path="/dashboardData/users" element={<Users />}/>  

        </Route>

      </Routes>
    </Router>

    </>
  )
}

export default App
