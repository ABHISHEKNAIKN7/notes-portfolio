export default function Navbar() {
    return (
        <nav className="w-full bg-black text-white px-6 py-4 flex justify-between items-center border-b border-gray-800">
            <h1 className="text-xl font-bold">Notes Portal</h1>

            <div className="flex gap-6 text-lg">
                <a href="/" className="hover:text-gray-400">Home</a>
                <a href="/notes" className="hover:text-gray-400">Notes</a>
                <a href="/about" className="hover:text-gray-400">About</a>
                <a href="/contact" className="hover:text-gray-400">Contact</a>
            </div>
        </nav>
    );
}
