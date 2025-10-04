import axios from 'axios'

const apiMethods =axios.create({
baseURL: import.meta.env.VITE_API_BASE_URL
})

export default apiMethods