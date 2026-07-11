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
                        I am a ServiceNow Developer with hands-on experience in
                        System Administration and Application Development. I
                        have worked with users, roles, groups, ACLs, forms,
                        tables, Flow Designer, scripting, and custom application
                        development to build and configure solutions on the
                        ServiceNow platform.
                    </p>

                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                        In addition to ServiceNow, I have experience in
                        full-stack web development using React, JavaScript, PHP,
                        MySQL, and Tailwind CSS I enjoy building scalable
                        enterprise solutions, automating business processes, and
                        continuously expanding my expertise in the ServiceNow
                        ecosystem while creating clean, efficient, and
                        user-focused applications.
                    </p>

                    <div className="flex gap-4">
                        <div className="px-4 py-2 border border-white/10 rounded-lg">
                            Flow Designer
                        </div>
                        <div className="px-4 py-2 border border-white/10 rounded-lg">
                            AI System Administration
                        </div>
                        <div className="px-4 py-2 border border-white/10 rounded-lg">
                            AI Application Developmet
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
                            ServiceNow Developer
                        </h3>
                        <p className="text-gray-400 text-sm">
                            Building enterprise applications, automating
                            workflows, and developing solutions on the
                            ServiceNow platform.
                        </p>
                    </div>

                    <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-400 transition">
                        <h3 className="text-xl font-semibold mb-2">
                            Full-Stack Developer
                        </h3>
                        <p className="text-gray-400 text-sm">
                            Creating responsive web applications with React,
                            PHP, MySQL, Tailwind CSS, and REST APIs.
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
