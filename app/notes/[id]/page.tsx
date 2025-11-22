export default function NotesPage() {
    const notes = [
        { id: 1, title: "Data Structures Notes", price: "₹49", description: "Complete DS notes with examples." },
        { id: 2, title: "Operating Systems Notes", price: "₹39", description: "Easy explanation of OS concepts." },
        { id: 3, title: "DBMS Notes", price: "₹29", description: "High-quality DBMS notes." },
    ];

    return (
        <div className="min-h-screen bg-black text-white px-6 py-10">
            <h1 className="text-3xl font-bold mb-8 text-center">Available Notes 📘</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {notes.map((note) => (
                    <div key={note.id} className="border border-gray-700 p-6 rounded-lg hover:bg-gray-900 transition">
                        <h2 className="text-xl font-semibold mb-2">{note.title}</h2>
                        <p className="text-gray-400 mb-4">{note.description}</p>
                        <p className="text-lg font-bold mb-4">{note.price}</p>
                        <button className="bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-300">
                            Buy Now
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
