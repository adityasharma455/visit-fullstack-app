import { dbPromise } from "../../../database/notesDB";

export async function savedLocally(note) {
    const db = await dbPromise;
    console.log("Indexed Db connect: savedlocally")
    await db.put("notes", note);
    console.log("Notes saved locally succefully")
    return note
    
}

export async function getLocalNotes(userId) {
        const db = await dbPromise;
        const notes = await db.getAllFromIndex("notes", "userId", userId);
        return notes        
}

export async function getAllPendingNotes(userId){
    const db = await dbPromise;
    const notes = await db.getAllFromIndex("notes", "userId", userId);
    return notes.filter(
        note => note.syncStatus=== "PENDING"
    );
}

export async function updateSyncStatus(clientId, syncStatus){
    const db = await dbPromise;
    const note = await db.get("notes", clientId);
    if(!note){
        throw new Error("Note not found in IndexedDB");
    };
    note.syncStatus = syncStatus;

    await db.put("notes", note);
    return note;
}