export default function Projects() {
    const notes = [
        { id: 1, title: "C Programming Notes", description: "Basics to Advanced", price: "₹49" },
        { id: 2, title: "DBMS Notes", description: "Important topics + diagrams", price: "₹39" },
        { id: 3, title: "CN Notes", description: "Simple & clean explanations", price: "₹59" },
        { id: 4, title: "OS Notes", description: "Easy-to-learn format", price: "₹29" },
        { id: 5, title: "DSA Notes", description: "Beginner friendly", price: "₹79" }
    ];

    return (
        <div className="min-h-screen bg-black text-white px-6 py-10">
            <h1 className="text-4xl font-bold mb-10 text-center">My Notes</h1>

            <div className="grid md:grid-cols-3 gap-6">
                {notes.map((note) => (
                    <div key={note.id} className="bg-gray-900 rounded-lg p-5 shadow-lg border border-gray-700">
                        <h2 className="text-2xl font-semibold">{note.title}</h2>
                        <p className="text-gray-400 mt-2">{note.description}</p>
                        <p className="text-green-400 font-bold mt-3">{note.price}</p>

                        <a
                            href={`/notes/${note.id}`}
                            className="block text-center w-full mt-4 bg-white text-black py-2 rounded-lg hover:bg-gray-300 transition"
                        >
                            View / Buy
                        </a>

                    </div>
                ))}
            </div>
        </div>
    );
}
