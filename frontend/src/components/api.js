import axios from "axious"
const API=axios.create({
    baseURL:"https://localhost:5000"
})
export default API;