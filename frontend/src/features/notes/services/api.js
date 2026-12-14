import api from "../../../services/api";

export const createNote = async(note)=>{
    const response = await api.post("/api/notes/createNote", note)
    return response.data;
}

export const getAllNotes = async()=>{
    const response = await api.get("/api/notes/getAllNotes")
    return response.data;
}