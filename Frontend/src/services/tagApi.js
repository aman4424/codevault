import api from "./api";

export const getTags=(params)=>{
    return api.get('/tags',{params});
}

export const createTag=(data)=>{
    return api.post('/tags',data);
}

export const updateTag=(data,id)=>{
    return api.patch(`/tags/${id}`,data);
}
export const deleteTag=(id)=>{
    return api.delete(`/tags/${id}`);
}