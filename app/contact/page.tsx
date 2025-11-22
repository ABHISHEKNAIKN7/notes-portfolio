export default function Contact() {
    return (
        <div className="p-10 min-h-screen bg-white text-black">
            <h1 className="text-3xl font-bold mb-4">Contact Us</h1>
            <p>If you have any questions or need support, reach us at:</p>
            <ul className="list-disc ml-5 mt-3">
                <li>Email: <a href="mailto:vercelportfolio@gmail.com" className="text-blue-600">vercelportfolio@gmail.com</a></li>
            </ul>
            <p>We aim to respond within 24 hours.</p>
        </div>
    );
}
