import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNote } from "../hooks/useNote";
import { PageShell, TopBar, Card, Field, TextInput, TextArea, PrimaryButton, SecondaryButton, Spinner } from "../../../components/ui";

function CreateNotes(){

    const navigate = useNavigate()

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("")

    const {createNote, loading, savedLocalNote} = useNote("");

    const handelSaveNotes = async ()=>{

        if(title.trim() ==="" || description.trim()===""){
            alert("Please enter both title and description")
            return;
        }
        
        try{
            await savedLocalNote({title, description});
            navigate("/notes");
        }
        catch(error){
            console.log(error.data.message)
        }

    }

    return(
        <PageShell maxWidth="max-w-2xl">
            <TopBar
                backTo="/notes"
                backLabel="Back to Notes"
                title="New Note"
                subtitle="Saved on this device first, then synced."
            />

            <Card className="p-5 sm:p-8">
                <form
                    className="space-y-5"
                    onSubmit={(event) => { event.preventDefault(); handelSaveNotes(); }}
                    noValidate
                >
                    {/* Title Input */}
                    <Field id="title" label="Title" required>
                        <TextInput
                            id="title"
                            type="text"
                            value={title}
                            onChange={(event)=> setTitle(event.target.value)}
                            placeholder="Give your note a title"
                            className="text-lg font-semibold"
                        />
                    </Field>

                    {/* Description Input */}
                    <Field id="description" label="Description" required hint={`${description.length} characters`}>
                        <TextArea
                            id="description"
                            value={description}
                            onChange={(event)=> setDescription(event.target.value)}
                            placeholder="Write your note here..."
                            rows={10}
                        />
                    </Field>

                    {/* Buttons: stacked on phones, side by side on bigger screens */}
                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
                        <SecondaryButton onClick={()=>navigate("/notes")} className="w-full sm:w-auto">
                            Cancel
                        </SecondaryButton>
                        <PrimaryButton type="submit" disabled={loading} className="w-full sm:w-auto">
                            {loading ? (<><Spinner /> Saving...</>) : "Save Note"}
                        </PrimaryButton>
                    </div>
                </form>
            </Card>
        </PageShell>
    )
}

export default CreateNotes;
