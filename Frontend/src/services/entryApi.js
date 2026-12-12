import api from "./api";

export const getEntries=(id,params)=>{
    return api.get(`/notebooks/${id}/entries`,{params});
}
export const getEntry=(notebookID,entryID)=>{
    return api.get(`/notebooks/${notebookID}/entries/${entryID}`);
}

export const createEntry=(notebookID,data)=>{
    return api.post(`/notebooks/${notebookID}/entries`,data);
}

export const updateEntry=(notebookID,entryID,data)=>{
    return api.patch(`/notebooks/${notebookID}/entries/${entryID}`,data);
}

export const updateFavorite=(notebookID,entryID,data)=>{
    return api.patch(`/notebooks/${notebookID}/entries/${entryID}/updateFavorite`,data)
}

export const deleteEntry=(notebookID,entryID)=>{
    return api.delete(`/notebooks/${notebookID}/entries/${entryID}`);
}