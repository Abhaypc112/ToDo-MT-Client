import axios from 'axios';
const AUTH = "http://localhost:3000/api/v1/auth";

export const googleAuth = async() => {
    const response =  await axios.get(`${AUTH}/google`);
    return response.data;
};