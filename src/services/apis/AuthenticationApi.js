import { deleteApi, getApi, patchApi, postApi, putApi } from ".."
import { BASE_URL_API } from "../../config/Vars"


export const AuthenticationAPI = {

	signUp: async data => {
		const url = `${BASE_URL_API}/users/register`
		return postApi(url, data)
	},
	signIn: async data => {
		const url = `${BASE_URL_API}/users/login`
		return postApi(url, data)
	},
	verifyOtp: async data => {
		// console.log('data :::27', JSON.stringify(data, null, 2));
		const url = `${BASE_URL_API}/users/confirm-otp`
		return postApi(url, data)
	},
	updateUser: async data => {
		const url = `${BASE_URL_API}/users/profile`
		return putApi(url, data)
	},
	getUSerProfile: async () => {
		const url = `${BASE_URL_API}/users/profile`
		return getApi(url)
	},
}
