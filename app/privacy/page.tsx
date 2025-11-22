export default function Privacy() {
    return (
        <div className="p-10 min-h-screen bg-white text-black">
            <h1 className="text-3xl font-bold mb-4">Privacy Policy</h1>
            <p>We respect your privacy. All personal information collected is used only for processing purchases and providing services.</p>
            <ul className="list-disc ml-5 mt-3">
                <li>We do not sell your data to third parties.</li>
                <li>Payment information is processed securely through Razorpay.</li>
                <li>We may update this policy from time to time.</li>
            </ul>
        </div>
    );
}
