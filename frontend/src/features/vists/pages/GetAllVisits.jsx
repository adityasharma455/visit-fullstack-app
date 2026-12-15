import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useVisit } from "../hooks/useVisit";
import { PageShell, TopBar, Card, PrimaryButton, SearchBox, SkeletonGrid, EmptyState, SyncBadge, Alert } from "../../../components/ui";

// Colours for the status badges
const aiBadge = {
    PENDING: "bg-gray-100 text-gray-700",
    DONE: "bg-purple-100 text-purple-800",
};

function formatDate(isoString){
    if(!isoString) return "";
    return new Date(isoString).toLocaleString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

function GetAllVisits(){
    const navigate = useNavigate();

    // Start with an empty array so .map and .length always work
    const [visits, setVisits] = useState([])
    const [search, setSearch] = useState("")

    const {isLoading, error, getAllLocalVisit, syncPendingVisits} = useVisit()

    useEffect(()=>{
        const loadVisits = async()=>{
            try{
                const data = await getAllLocalVisit()
                // Keep it an array, newest visit first
                const list = Array.isArray(data) ? data : [];
                list.sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate));
                setVisits(list)
            }catch(err){
                // The hook already sets `error`, which is shown below
                console.log("Load visits failed:", err)
            }
        };

        // Show what's on the device right away, then send pending visits
        // and reload so the badges change from "Not synced" to "Synced".
        const syncAndReload = async()=>{
            try{
                const { synced } = await syncPendingVisits();
                if(synced > 0) await loadVisits();
            }catch(err){
                console.log("Sync failed:", err)
            }
        };

        loadVisits().then(syncAndReload);

        // Internet came back → try again
        window.addEventListener("online", syncAndReload);
        return () => window.removeEventListener("online", syncAndReload);
    }, []);

    // Search by customer, contact person, location or territory
    const query = search.trim().toLowerCase();
    const filteredVisits = visits.filter((visit) =>
        [visit.customerName, visit.contactPerson, visit.location, visit.territory]
            .some((field) => field?.toLowerCase().includes(query))
    );

    return(
        <PageShell>
            <TopBar
                backTo="/home"
                title="My Visits"
                subtitle={`${visits.length} ${visits.length === 1 ? "visit" : "visits"} recorded`}
                actions={
                    <PrimaryButton onClick={() => navigate("/createVisit")}>
                        + New Visit
                    </PrimaryButton>
                }
            />

            {/* Search */}
            {visits.length > 0 && (
                <div className="mb-6">
                    <SearchBox
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by customer, contact, location or territory..."
                    />
                </div>
            )}

            {/* Error from the hook */}
            {error && <div className="mb-6"><Alert type="error">{error}</Alert></div>}

            {/* Loading */}
            {isLoading && <SkeletonGrid count={6} />}

            {/* Visits Grid */}
            {!isLoading && filteredVisits.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredVisits.map((visit) => (
                        <Card
                            key={visit.clientId}
                            className="p-5 flex flex-col hover:shadow-lg hover:-translate-y-0.5 transition duration-200"
                        >
                            {/* Customer + contact */}
                            <div className="flex items-start gap-3 mb-4">
                                <span className="shrink-0 w-11 h-11 rounded-xl bg-linear-to-br from-violet-500 to-purple-600 text-white flex items-center justify-center font-bold" aria-hidden="true">
                                    {visit.customerName?.charAt(0).toUpperCase() || "?"}
                                </span>
                                <div className="min-w-0">
                                    <h2 className="text-lg font-bold text-gray-800 leading-snug truncate">
                                        {visit.customerName}
                                    </h2>
                                    <p className="text-sm text-gray-600 truncate">
                                        {visit.contactPerson}
                                    </p>
                                    {visit.customerEmail && (
                                        <p className="text-xs text-gray-400 truncate">{visit.customerEmail}</p>
                                    )}
                                </div>
                            </div>

                            {/* Location / territory chips (only if filled) */}
                            {(visit.location || visit.territory) && (
                                <div className="flex flex-wrap gap-2 mb-3">
                                    {visit.location && (
                                        <span className="text-xs bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full">📍 {visit.location}</span>
                                    )}
                                    {visit.territory && (
                                        <span className="text-xs bg-gray-100 text-gray-700 px-2.5 py-1 rounded-full">🗺️ {visit.territory}</span>
                                    )}
                                </div>
                            )}

                            {/* Notes preview */}
                            <p className="text-gray-600 text-sm leading-6 mb-5 whitespace-pre-line line-clamp-3">
                                {visit.rawNotes}
                            </p>

                            {/* Footer: date + statuses */}
                            <div className="mt-auto pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs text-gray-400">
                                    {formatDate(visit.visitDate)}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    <SyncBadge status={visit.syncStatus} />
                                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${aiBadge[visit.aiStatus] || "bg-gray-100 text-gray-700"}`}>
                                        AI: {visit.aiStatus?.toLowerCase() || "—"}
                                    </span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Empty state: no visits at all */}
            {!isLoading && visits.length === 0 && (
                <EmptyState
                    icon="🤝"
                    title="No visits yet"
                    text="Record your first customer meeting. It's saved on this device and synced later."
                    actionLabel="+ Record your first visit"
                    onAction={() => navigate("/createVisit")}
                />
            )}

            {/* Empty state: visits exist but none match the search */}
            {!isLoading && visits.length > 0 && filteredVisits.length === 0 && (
                <p className="text-center mt-12 text-gray-500">
                    No visits match "{search}"
                </p>
            )}
        </PageShell>
    );
}

export default GetAllVisits;
