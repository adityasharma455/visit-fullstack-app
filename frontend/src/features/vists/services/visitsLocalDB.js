import { dbPromise } from "../../../database/notesDB";

export async function savedVisitLocally(visit){
    const db = await dbPromise;
    console.log("Local db Connected Successfully");
    await db.put("visits", visit);
    console.log("Visit save successfully: ", visit);
    return visit;
};

export async function getAllLocallyVisit(userId) {
    const db = await dbPromise;
    console.log("Local Db connected Successfully as to getAllLocallyVisit");
    const response = await db.getAllFromIndex("visits", "salesPersonId", userId);
    console.log("Visits: ", response);
    return response;    
};

export async function getAllPendingVisits(userId) {
    const db = await dbPromise;
    console.log("Local Db connected as to getAllPendingVisits");
    const visits = await db.getAllFromIndex("visits", "salesPersonId", userId);
    // Only the ones not sent yet; synced visits must not be sent again
    const pending = visits.filter(visit => visit.syncStatus === "PENDING");
    console.log("getAllPendingVisits", pending);
    return pending;
};

export async function updateSyncStatus(clientId, syncStatus) {
    const db = await dbPromise;
    const visit = await db.get("visits", clientId);
    if(!visit){
        throw new Error("Visit Not found in indexedDb");
    };
    visit.syncStatus = syncStatus;
    await db.put("visits", visit);
    return visit;
};



