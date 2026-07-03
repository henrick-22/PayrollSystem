import axios from "axios";

const API = "http://localhost:5000/api/departmentLookup";

export const getDepartments = async () => {

    const token = localStorage.getItem("token");

    return await axios.get(API, {

        headers: {

            Authorization: `Bearer ${token}`

        }

    });

};