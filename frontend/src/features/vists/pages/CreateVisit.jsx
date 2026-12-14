import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useVisit } from "../hooks/useVisit";
import { PageShell, TopBar, Card, Field, TextInput, TextArea, PrimaryButton, SecondaryButton, Spinner, Alert } from "../../../components/ui";


function CreateVisit(){
    const navigate = useNavigate();

    const [customerName, setCustomerName] = useState("")
    const [contactPerson, setContactPerson] = useState("")
    const [customerEmail, setCustomerEmail] = useState("")
    const [location, setLocation] = useState("")
    const [territory, setTerritory] = useState("")
    const [rawNotes, setRawNotes] = useState("")

    // Errors from checking the form on this page (before saving)
    const [formError, setFormError] = useState("")
    const [successMessage, setSuccessMessage] = useState("")

    // From the hook: loading state, save error, and the save function
    const {isLoading, error, saveVisitLocally} = useVisit()

    const resetForm = () => {
        setCustomerName("")
        setContactPerson("")
        setCustomerEmail("")
        setLocation("")
        setTerritory("")
        setRawNotes("")
    }

    const handleSaveVisit = async () => {
        setFormError("")
        setSuccessMessage("")

        // Check required fields before saving
        if(!customerName.trim() || !contactPerson.trim() || !rawNotes.trim()){
            setFormError("Customer name, contact person and visit notes are required")
            return;
        }

        // Email is optional, but if given it must look like an email
        if(customerEmail.trim() && !/^\S+@\S+\.\S+$/.test(customerEmail.trim())){
            setFormError("Please enter a valid email address")
            return;
        }

        try{
            // Only send the fields the user typed; the hook adds the rest
            await saveVisitLocally({
                customerName: customerName.trim(),
                contactPerson: contactPerson.trim(),
                customerEmail: customerEmail.trim(),
                location: location.trim(),
                territory: territory.trim(),
                rawNotes: rawNotes.trim()
            });

            setSuccessMessage("Visit saved successfully")
            resetForm()
        }catch(err){
            // The hook already sets `error`, which is shown below
            console.log("Save visit failed:", err)
        }
    }

    return( 
        <PageShell maxWidth="max-w-3xl">
            <TopBar
                backTo="/visits"
                backLabel="Back to Visits"
                title="New Visit"
                subtitle="Record what happened in your customer meeting."
            />

            <Card className="p-5 sm:p-8">
                <form
                    className="space-y-8"
                    onSubmit={(event) => { event.preventDefault(); handleSaveVisit(); }}
                    noValidate
                >
                    {/* Section 1: who */}
                    <section>
                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-500 mb-4">
                            <span className="w-7 h-7 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center" aria-hidden="true">👤</span>
                            Customer
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Field id="customerName" label="Customer name" required>
                                <TextInput
                                    id="customerName"
                                    type="text"
                                    value={customerName}
                                    onChange={(event) => setCustomerName(event.target.value)}
                                    placeholder="e.g. Acme Pvt Ltd"
                                />
                            </Field>

                            <Field id="contactPerson" label="Contact person" required>
                                <TextInput
                                    id="contactPerson"
                                    type="text"
                                    value={contactPerson}
                                    onChange={(event) => setContactPerson(event.target.value)}
                                    placeholder="Who did you meet?"
                                />
                            </Field>

                            <div className="sm:col-span-2">
                                <Field id="customerEmail" label="Customer email" optional>
                                    <TextInput
                                        id="customerEmail"
                                        type="email"
                                        inputMode="email"
                                        value={customerEmail}
                                        onChange={(event) => setCustomerEmail(event.target.value)}
                                        placeholder="contact@company.com"
                                    />
                                </Field>
                            </div>
                        </div>
                    </section>

                    {/* Section 2: where */}
                    <section>
                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-500 mb-4">
                            <span className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center" aria-hidden="true">📍</span>
                            Place
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <Field id="location" label="Location" optional>
                                <TextInput
                                    id="location"
                                    type="text"
                                    value={location}
                                    onChange={(event) => setLocation(event.target.value)}
                                    placeholder="City / address"
                                />
                            </Field>

                            <Field id="territory" label="Territory" optional>
                                <TextInput
                                    id="territory"
                                    type="text"
                                    value={territory}
                                    onChange={(event) => setTerritory(event.target.value)}
                                    placeholder="e.g. North Zone"
                                />
                            </Field>
                        </div>
                    </section>

                    {/* Section 3: what */}
                    <section>
                        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-gray-500 mb-4">
                            <span className="w-7 h-7 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center" aria-hidden="true">🗒️</span>
                            Meeting notes
                        </h2>
                        <Field id="rawNotes" label="Visit notes" required hint={`${rawNotes.length} characters`}>
                            <TextArea
                                id="rawNotes"
                                value={rawNotes}
                                onChange={(event) => setRawNotes(event.target.value)}
                                placeholder="What was discussed? Needs, objections, next steps..."
                                rows={7}
                            />
                        </Field>
                    </section>

                    {/* Messages: form check error, save error from hook, success */}
                    {(formError || error) && <Alert type="error">{formError || error}</Alert>}
                    {successMessage && <Alert type="success">{successMessage}</Alert>}

                    {/* Buttons */}
                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-gray-100">
                        <p className="text-xs text-gray-400 sm:pt-4">
                            <span className="text-red-500">*</span> Required fields
                        </p>
                        <div className="flex flex-col-reverse sm:flex-row gap-3 sm:pt-4">
                            <SecondaryButton onClick={() => navigate("/visits")} className="w-full sm:w-auto">
                                View all visits
                            </SecondaryButton>
                            <PrimaryButton type="submit" disabled={isLoading} className="w-full sm:w-auto">
                                {isLoading ? (<><Spinner /> Saving...</>) : "Save Visit"}
                            </PrimaryButton>
                        </div>
                    </div>
                </form>
            </Card>
        </PageShell>
    );
}

export default CreateVisit;
