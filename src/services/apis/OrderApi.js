import { deleteApi, getApi, patchApi, postApi } from ".."
import { BASE_URL_API } from "../../config/Vars"


export const OrderApi = {

    placeOrder: async (data) => {
        const url = `${BASE_URL_API}/orders`
        return postApi(url, data)
    },
  
}
