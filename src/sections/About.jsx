import { motion } from "framer-motion";

function About() {
    return (
        <section
            id="about"
            className="min-h-screen flex items-center px-6 py-20">
            <div
                className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center"
                data-aos="fade-up">
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        About <span className="text-cyan-400">Me</span>
                    </h2>

                    <p className="text-gray-400 text-lg leading-relaxed mb-6">
                        I am a frontend developer focused on building clean,
                        responsive, and user-friendly web applications. I work
                        with React, Tailwind CSS, and JavaScript to create
                        modern UI experiences with attention to performance and
                        usability.
                    </p>

                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        I also have hands-on experience with full-stack
                        development using PHP and MySQL, including building an
                        IT Help Desk Ticketing System with authentication,
                        role-based access, and dashboard features. Alongside web
                        development, I have experience working with the
                        ServiceNow platform, including system administration and
                        application development.
                    </p>

                    <div className="flex gap-4">
                        <div className="px-4 py-2 border border-white/10 rounded-lg">
                            React
                        </div>
                        <div className="px-4 py-2 border border-white/10 rounded-lg">
                            Tailwind
                        </div>
                        <div className="px-4 py-2 border border-white/10 rounded-lg">
                            JavaScript
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="grid gap-6">
                    <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-400 transition">
                        <h3 className="text-xl font-semibold mb-2">
                            Frontend Developer
                        </h3>
                        <p className="text-gray-400 text-sm">
                            Building responsive UI with React & modern tools.
                        </p>
                    </div>

                    <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-400 transition">
                        <h3 className="text-xl font-semibold mb-2">
                            ServiceNow Developer
                        </h3>
                        <p className="text-gray-400 text-sm">
                            Experience in system admin & application
                            development.
                        </p>
                    </div>

                    <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-400 transition">
                        <h3 className="text-xl font-semibold mb-2">
                            Problem Solver
                        </h3>
                        <p className="text-gray-400 text-sm">
                            Focused on clean code and scalable solutions.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

export default About;
