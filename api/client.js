// import axios from "axios";

// const client = axios.create({
//   baseURL: process.env.REACT_APP_API_BASE_URL_ORI,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default client;
import axios from "axios";


export const apiNode = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL_NODE ,
  // do not set default Content-Type here so that FormData requests
  // can let the browser set the multipart/form-data boundary automatically
});


export const apiOri = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL_ORI,
  // default headers intentionally left empty to allow axios/browser
  // to set appropriate Content-Type per-request
});
