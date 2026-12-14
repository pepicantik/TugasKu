import axios from "axios";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/tasks`;

export const getTasks = () =>{
    return axios.get(API_URL);
};

export const getDetailTask = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

export const createTask = (data) => {
    return axios.post(API_URL, data);
};

export const updateTask = (id, data) => {
    return axios.put(`${API_URL}/${id}`, data);
};

export const deleteTask = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

