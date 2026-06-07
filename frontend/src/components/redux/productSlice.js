// src/redux/productSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

// 🔁 1. Get Home Page Limited Products
export const fetchHomeProducts = createAsyncThunk('products/fetchHome',
  async () => {
    const res = await api.get('/api/getProduct');
    return res.data;
  }
);

// 🔁 2. Get All Products
export const fetchAllProducts = createAsyncThunk('products/fetchAll',
  async () => {
    const res = await api.get('/api/getAllProduct');
    return res.data;
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState: {
    homeItems: [],
    allItems: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Home Products
      .addCase(fetchHomeProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchHomeProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.homeItems = action.payload;
      })
      .addCase(fetchHomeProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // All Products
      .addCase(fetchAllProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.allItems = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default productSlice.reducer;