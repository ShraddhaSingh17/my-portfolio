function Footer() {
    return (
        <footer className="py-10 border-t border-white/10 bg-black text-center">
            <h3 className="text-xl font-semibold mb-2">Shraddha Singh</h3>

            <p className="text-gray-500 text-sm">
                Frontend Developer | Full Stack Developer (Frontend-Focused)
            </p>

            <p className="text-gray-600 text-xs mt-4">
                © {new Date().getFullYear()} All Rights Reserved
            </p>
        </footer>
    );
}

export default Footer;
