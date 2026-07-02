import axios from "axios";

const API = "http://localhost:5000/api/employees";

export const getEmployees = async () => {

    const token = localStorage.getItem("token");

    return await axios.get(API, {

        headers: {

            Authorization: `Bearer ${token}`

        }

    });

};