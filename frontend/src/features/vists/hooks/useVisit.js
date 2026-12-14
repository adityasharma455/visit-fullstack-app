import { useState } from "react";
import { savedVisitLocally, getAllLocallyVisit} from "../services/visitsLocalDB";


export function useVisit(){
    const [isLoading, setLoading] = useState(false)
    const [error, setError] = useState("")


    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );
    const userId = user?.id 

    const saveVisitLocally  = async(visit)=>{
        try{
            setLoading(true)
            setError("")
            const visitData = {
                ...visit,
                clientId: crypto.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2),
                salesPersonId: userId,
                visitDate: new Date().toISOString(),
                audioFilePath: null,
                meetingSummary: null,
                painPoints: null,
                actionItems: null,
                nextStep: null,
                customerEmotion: null,
                dealProbability: null,
                suggestedStrategy: null,
                outcomeStatus: null,
                followUpDate: null,
                aiStatus: "PENDING",
                syncStatus: "PENDING"
            }
            const response = await savedVisitLocally(visitData);
            return response 

        }catch(err){
            console.log("Local DB backend Error:", err.response?.data);
            setError(err.response?.data || "Saved Note Locally Failed");
            throw err;

        }finally{
            setLoading(false)
        }
    }

    const getAllLocalVisit = async()=>{
        // Not logged in → no visits to load
        if(!userId) return [];
        try{
            setLoading(true)
            setError("")
            const response = await getAllLocallyVisit(userId);
            console.log("get all visit in hooks: ", response);
            return response;

        }catch(error){
            console.log("Error in hook: ", error);
            setError(error.message || "Failed to get all visits");
            throw error;
        }finally{
            setLoading(false)
        }
       
    }


    return {
        isLoading,
        error,
        saveVisitLocally,
        getAllLocalVisit
    }
}