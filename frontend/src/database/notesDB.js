import {openDB} from"idb";

const DB_NAME = "NotesDatabase";
const DB_VERSION = 2;

export const dbPromise= openDB(DB_NAME, DB_VERSION, {
    upgrade(db){
        
        if(!db.objectStoreNames.contains("notes")){
            const noteStore = db.createObjectStore("notes",{
                keyPath: "clientId"
            });

            noteStore.createIndex("syncStatus", "syncStatus");
            noteStore.createIndex("userId", "userId");
        }

        if(!db.objectStoreNames.contains("visits")){
            const visitStore = db.createObjectStore("visits", {
                keyPath: "clientId"
            });

            visitStore.createIndex("salesPersonId", "salesPersonId");
            visitStore.createIndex("customerName", "customerName");
            visitStore.createIndex("contactPerson", "contactPerson");
            visitStore.createIndex("customerEmail", "customerEmail");
            visitStore.createIndex("location", "location");
            visitStore.createIndex("visitDate", "visitDate");
            visitStore.createIndex("territory", "territory");
            visitStore.createIndex("rawNotes", "rawNotes");
            visitStore.createIndex("audioFilePath", "audioFilePath");
            visitStore.createIndex("meetingSummary", "meetingSummary");
            visitStore.createIndex("painPoints", "painPoints");
            visitStore.createIndex("actionItems", "actionItems");
            visitStore.createIndex("nextStep", "nextStep");
            visitStore.createIndex("cutomerEmotion", "cutomerEmotion");
            visitStore.createIndex("dealProbability", "dealProbability");
            visitStore.createIndex("suggestedStrategy", "suggestedStrategy");
            visitStore.createIndex("outcomeIndex", "outcomeIndex");
            visitStore.createIndex("followUpDate", "followUpDate");
            visitStore.createIndex("aiStatus", "aiStatus");
            visitStore.createIndex("syncStatus", "syncStatus");

        }
    }
});