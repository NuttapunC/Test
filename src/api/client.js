import axios from "axios";

export const api = axios.create({
  baseURL:
    "https://nest-js-basic-api.onrender.com/users/4f8e59b8-30a1-479d-b075-25033eb348b9/notes",
});
