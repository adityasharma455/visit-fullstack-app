import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNote } from "../hooks/useNote";
import { PageShell, TopBar, Card, PrimaryButton, SecondaryButton, SearchBox, SkeletonGrid, EmptyState, SyncBadge } from "../../../components/ui";
import { formatDate } from "../../../utils/formatDate";

function AllNotes(){
    const navigate = useNavigate();

    const [notes, setNotes]= useState([]);
    const {getAllNotes, loading, getAllLocalNotes} = useNote();

    useEffect( ()=>{
        const loadNotes = async ()=>{
            try{
                const data = await getAllLocalNotes();
                setNotes(data);
            }catch(err){
                console.log(err.data?.message)
            }
        };
        loadNotes();

    }, []);

    // UI only: what is typed in the search box
    const [search, setSearch] = useState("");

    // UI only: filter the loaded notes by the search box
    const query = search.trim().toLowerCase();
    const noteList = Array.isArray(notes) ? notes : [];
    const filteredNotes = noteList.filter((note) =>
        [note.title, note.description].some((field) => field?.toLowerCase().includes(query))
    );

    return (
        <PageShell>
            <TopBar
                backTo="/home"
                title="My Notes"
                subtitle={`${noteList.length} ${noteList.length === 1 ? "note" : "notes"} · Keep your thoughts organized`}
                actions={
                    <>
                        <SecondaryButton onClick={()=> navigate("/profile")}>
                            👤 <span className="hidden sm:inline">Profile</span>
                        </SecondaryButton>
                        <PrimaryButton onClick={()=> navigate("/createNotes")}>
                            + New Note
                        </PrimaryButton>
                    </>
                }
            />

            {/* Search */}
            {noteList.length > 0 && (
                <div className="mb-6">
                    <SearchBox
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search your notes..."
                    />
                </div>
            )}

            {/* Loading */}
            {loading && noteList.length === 0 && <SkeletonGrid count={6} />}

            {/* Notes Grid */}
            {filteredNotes.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {filteredNotes.map((note)=>(
                        <Card
                            key={note.clientId || note.id}
                            className="group p-5 flex flex-col hover:shadow-lg hover:-translate-y-0.5 transition duration-200"
                        >
                            <div className="flex items-start gap-3 mb-3">
                                <span className="shrink-0 w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg" aria-hidden="true">📝</span>
                                <h2 className="text-lg font-bold text-gray-800 leading-snug break-words line-clamp-2">
                                    {note.title}
                                </h2>
                            </div>

                            <p className="text-gray-600 text-sm leading-6 mb-5 whitespace-pre-line line-clamp-4">
                                {note.description}
                            </p>

                            <div className="mt-auto pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs text-gray-400">
                                    {formatDate(note.createdAt)}
                                </p>
                                <SyncBadge status={note.syncStatus} />
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Empty State: no notes at all */}
            {!loading && noteList.length === 0 && (
                <EmptyState
                    icon="🗒️"
                    title="No notes yet"
                    text="Capture your first idea. Notes are saved on this device and sync when you're online."
                    actionLabel="+ Create your first note"
                    onAction={() => navigate('/createNotes')}
                />
            )}

            {/* Empty State: search found nothing */}
            {noteList.length > 0 && filteredNotes.length === 0 && (
                <p className="text-center text-gray-500 mt-12">No notes match "{search}"</p>
            )}
        </PageShell>
    )
}

export default AllNotes;
