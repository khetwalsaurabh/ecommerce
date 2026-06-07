import React from 'react';
import { Navigate } from 'react-router-dom';


const PrivateRoute = ({ children }) => {
  const storedUser = JSON.parse(localStorage.getItem("user"));


  if (!storedUser || !storedUser.token) {
    return <Navigate to="/userLogin" />;
  }

  
  if (storedUser.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
};

export default PrivateRoute;