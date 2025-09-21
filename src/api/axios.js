import axios from "axios";

const instace = axios.create({
  baseURL: "http://192.168.0.108:3000/api",
  withCredentials: true,
});

export default instace;
