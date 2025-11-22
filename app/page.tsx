export default function Home() {
    return (
        <section className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">
            <h1 className="text-5xl font-bold mb-4 text-center">
                Welcome to My Notes Store 📚
            </h1>

            <p className="text-lg text-gray-300 mb-6 text-center max-w-xl">
                Get high-quality Computer Science notes created by me.
                Simple, clean and easy to understand.
            </p>

            <a
                href="/projects"
                className="bg-white text-black px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
                Explore Notes →
            </a>
        </section>
    );
}
