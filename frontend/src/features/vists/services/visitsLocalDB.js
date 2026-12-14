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

    return response
    
}


