import axios from "axios";

const API = "http://localhost:5000/api/genderLookup";

export const getGenders = async () => {

    const token = localStorage.getItem("token");

    return await axios.get(API, {

        headers: {

            Authorization: `Bearer ${token}`

        }

    });

};