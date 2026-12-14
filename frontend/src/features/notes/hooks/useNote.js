import { useState } from "react";
import { createNote as createNoteApi, getAllNotes as getAllNoteApi } from "../services/api";
import { savedLocally , getLocalNotes, getAllPendingNotes, updateSyncStatus} from "../services/notesLocalDB";


export function useNote(){
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("")

    const user =   JSON.parse(
                localStorage.getItem("user") || "null"
            );

    const userId = user?.id

    const savedLocalNote = async(note)=>{
        try{
            setLoading(true)
            setError("")
            

            if(!user?.id){
                throw new Error("Please Login fist");
            }

            const Notedata = {
                clientId: crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2),
                userId: user.id,
                title :note.title.trim(),
                description: note.description.trim(),
                syncStatus: "PENDING",
                createdAt: new Date().toISOString()
            };

            const data = await savedLocally(Notedata);
            await syncPendingNotes();
            return data

        }catch(err){
            console.log("Local DB backend Error:", err.response?.data);
            setError(err.response?.data || "Saved Note Locally Failed");
            throw err;
        }
        finally{
            setLoading(false)
        }
    }

    

    const getAllLocalNotes = async()=>{
        if(!userId) return [];
        try{
            setLoading(true)
            setError("")
            const data = await getLocalNotes(userId)
            return data
        }catch(err){
            console.log("Backend Error during get local notes:", err.response?.data)
            setError(err.response?.data || "Get Locat notes failed")
            throw err;
        }
        finally{
            setLoading(false)
        }
    }

    const createNote = async(note)=>{
        try{
        setLoading(true)
        setError("")

        const data = await createNoteApi(note)
        return data
    }catch(err){
        console.log("Backend Error :", err.response?.data);
        setError(err.response?.data?.message || "Creation of Note failed");
        throw err;
    }
    finally{
        setLoading(false)
    }

    }

    const getAllNotes = async() =>{
        try{
            setLoading(true)
            setError("")

            const data = await getAllNoteApi();
            return data
        }
        catch(err){
            console.log("Backend Error: ", err.response?.data)
            setError(err.response?.data?.message || "Failed to fetch the notes")
            throw err;
        }
        finally{
            setLoading(false)
        }
    }


    const syncPendingNotes = async() =>{
        if(!navigator.onLine){
            console.log("Browser is offline");
            return;
        };

        try{
            setLoading(true);
            setError("");
            const pendingNotes = await getAllPendingNotes(userId);
            for(const note of pendingNotes){
                try{
                const response = await createNote(note)

                console.log("create note response : ", response)

                if(response.note){
                    await updateSyncStatus(note.clientId, "SYNCED");
                    console.log("Note synces and title is : ", note.title);
                }
            }catch(err){
                console.log("Failed to Sync", note.title, err.response?.data?.message || err.message);
            }
            }
        }catch(err){
            console.log(err.message || "Sync failed")
        }finally{
            setLoading(false)
        }
    }

    return {
        savedLocalNote,
        getAllLocalNotes,
        createNote,
        getAllNotes,
        syncPendingNotes,
        loading,
        error
    }
    
}