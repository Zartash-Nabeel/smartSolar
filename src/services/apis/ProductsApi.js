import { deleteApi, getApi, patchApi, postApi } from ".."
import { BASE_URL_API } from "../../config/Vars"


export const ProductsAPI = {

    getProductsList: async (category = '', brand = '', minPrice = '', maxPrice = '') => {
        const url = `${BASE_URL_API}/products?category=${category}&brand=${brand}&minPrice=${minPrice}&maxPrice=${maxPrice}`
        return getApi(url)
    },
    getCategories: async (data) => {
        const url = `${BASE_URL_API}/products/categories`
        return getApi(url, data)
    },
    getBrands: async (data) => {
        const url = `${BASE_URL_API}/products/brands`
        return getApi(url, data)
    },
    placeOrder: async (data) => {
        const url = `${BASE_URL_API}/orders`
        return postApi(url, data)
    },
    confirmPayment: async (data) => {
        const url = `${BASE_URL_API}/orders/confirm-payment`
        return postApi(url, data)
    },
    getMyOrders: async (data) => {
        const url = `${BASE_URL_API}/orders`
        return getApi(url, data)
    },

}
