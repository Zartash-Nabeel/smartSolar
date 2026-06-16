import { deleteApi, getApi, patchApi, postApi } from ".."
import { BASE_URL_API } from "../../config/Vars"


export const ServicesAPI = {

    getServices: async (type = '', packageSize = '', location = '') => {
        const url = `${BASE_URL_API}/services?type=${type}&packageSize=${packageSize}&location=${location}`
        return getApi(url)
    },
    getServicesTypes: async () => {
        const url = `${BASE_URL_API}/services/types`
        return getApi(url)
    },
    getServicesLocations: async () => {
        const url = `${BASE_URL_API}/services/locations`
        return getApi(url)
    },
    getServicesPackages: async () => {
        const url = `${BASE_URL_API}/services/packages`
        return getApi(url)
    },

}
