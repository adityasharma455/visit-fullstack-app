import { useState } from "react";
import { savedVisitLocally, getAllLocallyVisit, getAllPendingVisits, updateSyncStatus } from "../services/visitsLocalDB";
import { createVisit as createVisitApi, getAllVisits as getAllVisitsApi } from '../services/api';

export function useVisit(){
    const [isLoading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const user = JSON.parse(
        localStorage.getItem("user") || "null"
    );
    const userId = user?.id

    // Turn any error into a plain string, so it can be shown in <Alert>.
    // (err.response.data is an object; rendering an object crashes React.)
    const getErrorMessage = (err, fallback) =>
        err?.response?.data?.message || err?.message || fallback;

    // Send every PENDING visit to the backend and mark the ones that made it as SYNCED.
    // Never throws: a failed sync just leaves the visit PENDING for the next try.
    const syncPendingVisits = async()=>{
        if(!userId) return { synced: 0, failed: 0 };

        if(!navigator.onLine){
            console.log("Browser is offline, sync skipped");
            return { synced: 0, failed: 0 };
        }

        let synced = 0;
        let failed = 0;

        const visits = await getAllPendingVisits(userId);

        for(const visit of visits){
            try{
                // services/api.js already returns response.data → { message, visit }
                const data = await createVisitApi(visit);

                if(data?.visit){
                    await updateSyncStatus(visit.clientId, "SYNCED");
                    synced++;
                }
            }catch(err){
                // 409 = the server already has this visit (an earlier sync saved it
                // but we never marked it). It IS synced, so mark it.
                if(err.response?.status === 409){
                    await updateSyncStatus(visit.clientId, "SYNCED");
                    synced++;
                }else{
                    failed++;
                    console.log("Failed to sync", visit.clientId, getErrorMessage(err, "Unknown error"));
                }
            }
        }

        console.log(`Sync done: ${synced} synced, ${failed} failed`);
        return { synced, failed };
    }

    // Save on this device first, then try to sync.
    // The local save is what matters: a sync problem must not make it look like the save failed.
    const saveVisitLocally = async(visit)=>{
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
            const saved = await savedVisitLocally(visitData);
            console.log("Saved to local DB");

            try{
                await syncPendingVisits();
            }catch(syncErr){
                console.log("Sync after save failed (visit is still saved locally):", syncErr);
            }

            return saved;

        }catch(err){
            console.log("Local save error:", err);
            setError(getErrorMessage(err, "Saving the visit on this device failed"));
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
            return await getAllLocallyVisit(userId);
        }catch(err){
            console.log("Error in hook: ", err);
            setError(getErrorMessage(err, "Failed to get all visits"));
            throw err;
        }finally{
            setLoading(false)
        }
    }

    // Visits stored on the server (for this logged-in user, taken from the token)
    const getAllServerVisits = async()=>{
        try{
            setLoading(true);
            setError("");
            const data = await getAllVisitsApi();   // already response.data → { message, count, visits }
            return data.visits;
        }catch(err){
            console.log("Backend Error: ", err.response?.data);
            setError(getErrorMessage(err, "Visits could not be fetched"));
            throw err;
        }finally{
            setLoading(false)
        }
    }

    return {
        isLoading,
        error,
        saveVisitLocally,
        getAllLocalVisit,
        getAllServerVisits,
        syncPendingVisits
    }
}
