import { createSlice } from "@reduxjs/toolkit"
import { use } from "react";

const initialState = {
    token: null,
    userID: null,
    name: null,
    email: null,
    role: "passenger",
    isDriver: false,
    driverStatus: "offline",
    balance: null,
    wishlist: [],
    cart: [],
    userProfile: null
}

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, { payload }) => {
            console.log('data, pay', payload?.token, payload?.data)
            state.token = payload.token;
            state.userID = payload?._id;
            state.email = payload?.email;
            state.name = payload?.name

        },
        logout: (state) => {
            state.token = null;
            state.userID = null;
            state.userInfo = null;
            state.role = "passenger";
            state.wishlist = [];
            state.cart = [];
            state.userProfile = null
        },
        userProfile: (state, { payload }) => {
            console.log('payload userpfioea', payload);

            state.userProfile = payload;
        },
        // WISHLIST
        addToWishlist: (state, { payload }) => {
            const exists = state?.wishlist?.find(item => item._id === payload._id);
            if (!exists) state?.wishlist?.push(payload);
        },
        removeFromWishlist: (state, { payload }) => {
    state.wishlist = state?.wishlist?.filter(item => item._id !== payload._id);
},
        clearWishlist: (state) => {
            state.wishlist = [];
        },

        // CART
        addToCart: (state, { payload }) => {
            const existingItem = state?.cart?.find(item => item._id === payload._id);
            if (existingItem) {
                existingItem.quantity += payload.quantity || 1;
            } else {
                state?.cart?.push({ ...payload, quantity: payload.quantity || 1 });
            }
        },
        removeFromCart: (state, { payload }) => {
            state.cart = state.cart.filter(item => item._id !== payload._id);
        },
        updateCartQuantity: (state, { payload }) => {
            const item = state.cart.find(item => item._id === payload._id);
            if (item) {
                item.quantity = payload.quantity;
            }
        },
        clearCart: (state) => {
            state.cart = [];
        },
    },
})

export const {
    login,
    logout,
    addToWishlist,
    removeFromWishlist,
    clearWishlist,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    userProfile
} = authSlice.actions

export default authSlice.reducer
