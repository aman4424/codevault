import api from "./api";

export const getSearch= (params)=>{
   return  api.get('/search',{params});
}