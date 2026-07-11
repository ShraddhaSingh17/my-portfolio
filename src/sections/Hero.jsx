import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-40 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl" />

                <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl w-full grid md:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, y: 70 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}>
                    <p className="text-cyan-400 text-lg mb-4">
                        ServiceNow Developer | Full-Stack Developer
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                        Building Enterprise
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                            ServiceNow Solutions & Modern Web Apps
                        </span>
                    </h1>

                    <p className="text-gray-400 mt-6 text-lg max-w-xl leading-relaxed">
                        I’m a ServiceNow Developer with hands-on experience in
                        System Administration, Application Development, Flow
                        Designer, scripting, and enterprise application
                        development. I also build full-stack web applications
                        using React, PHP, MySQL, and Tailwind CSS, combining
                        modern web technologies with ITSM solutions.
                    </p>

                    <div className="flex gap-5 mt-8">
                        <a
                            href="#projects"
                            className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition duration-300">
                            Explore Projects
                        </a>

                        <a
                            href="#contact"
                            className="px-8 py-4 rounded-full border border-white/20 hover:border-cyan-400 transition duration-300">
                            Contact Me
                        </a>
                    </div>

                    <div className="flex gap-5 mt-10">
                        <a
                            href="https://github.com/ShraddhaSingh17"
                            target="_blank"
                            className="p-4 rounded-full border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition">
                            <FaGithub />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/shraddha-singh-64542b311/"
                            target="_blank"
                            className="p-4 rounded-full border border-white/10 hover:border-cyan-400 hover:text-cyan-400 transition">
                            <FaLinkedin />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 blur-2xl opacity-40" />

                        <img
                            src="/profile.jpg"
                            alt="Profile"
                            className="relative w-[320px] h-[320px] md:w-[420px] md:h-[420px] object-cover rounded-full border border-white/10"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default Hero;
