import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";

function Contact() {
    return (
        <section
            id="contact"
            className="min-h-screen px-6 py-20 flex items-center">
            <div className="max-w-6xl mx-auto w-full">
                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-center mb-16">
                    Get In <span className="text-cyan-400">Touch</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-12 items-start">
                    {/* Left Info */}
                    <motion.div
                        data-aos="fade-right"
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}>
                        <h3 className="text-2xl font-semibold mb-4">
                            Let’s Connect
                        </h3>

                        <p className="text-gray-400 mb-6 leading-relaxed">
                            I'm open to ServiceNow Developer, Application
                            Developer, and ITSM-related opportunities. Whether
                            you're looking to discuss a project, collaboration,
                            or a potential role, feel free to reach out.
                        </p>

                        <div className="flex gap-4">
                            <a
                                href="https://github.com/ShraddhaSingh17"
                                target="_blank"
                                className="p-3 border border-white/10 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition">
                                <FaGithub />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/shraddha-singh-64542b311/"
                                target="_blank"
                                className="p-3 border border-white/10 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition">
                                <FaLinkedin />
                            </a>

                            <a
                                href="mailto:shraddhanim2004@gmail.com"
                                className="p-3 border border-white/10 rounded-full hover:border-cyan-400 hover:text-cyan-400 transition">
                                <Mail />
                            </a>
                        </div>
                    </motion.div>

                    {/* Right Form */}
                    <motion.form
                        data-aos="fade-left"
                        action="https://formspree.io/f/meeayrrn"
                        method="POST"
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        viewport={{ once: true }}
                        className="p-6 rounded-2xl border border-white/10 bg-white/5 space-y-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
                            required
                        />

                        <textarea
                            name="message"
                            rows="5"
                            placeholder="Your Message"
                            className="w-full p-3 rounded-lg bg-black border border-white/10 focus:border-cyan-400 outline-none"
                            required
                        />

                        <button
                            type="submit"
                            className="w-full py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 transition font-medium">
                            Send Message
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
}

export default Contact;
