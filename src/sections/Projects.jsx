import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

function Projects() {
    const projects = [
        {
            title: "IT Help Desk Ticketing System",
            desc: "Full-stack ticket management system with authentication, RBAC, SLA tracking, analytics, and admin dashboard.",
            tech: ["React", "PHP", "MySQL", "Tailwind"],
            github: "https://github.com/ShraddhaSingh17/IT_HELPDESK_SYSTEM",
            live: "https://helpdesksystem.infinityfree.me",
            featured: true,
        },
        {
            title: "Birthday Reminder App",
            desc: "Responsive app to track birthdays and manage reminders.",
            tech: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/ShraddhaSingh17/frontend-projects/tree/master/birthday-reminder",
            live: "https://abirthdayreminder.netlify.app/",
            featured: false,
        },
        {
            title: "Daily Quote App",
            desc: "Displays motivational quotes with a clean UI and API-based updates.",
            tech: ["React", "Tailwind"],
            github: "https://github.com/ShraddhaSingh17/frontend-projects/tree/master/daily-quote-app",
            live: "https://dailymotivationalquotes.netlify.app/",
            featured: false,
        },
    ];

    return (
        <section id="projects" className="px-6 py-20 min-h-screen">
            <div
                data-aos="fade-up"
                className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-center mb-16">
                    My <span className="text-cyan-400">Projects</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`p-6 rounded-2xl border transition group ${
                                project.featured
                                    ? "border-cyan-400 bg-white/5 shadow-[0_0_25px_rgba(34,211,238,0.15)]"
                                    : "border-white/10 bg-white/5 hover:border-cyan-400"
                            }`}>
                            {project.featured && (
                                <span className="text-xs text-cyan-400 font-semibold">
                                    Featured Project
                                </span>
                            )}

                            <h3 className="text-2xl font-bold mt-2 group-hover:text-cyan-400 transition">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 mt-3 text-sm leading-relaxed">
                                {project.desc}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-4">
                                {project.tech.map((t, i) => (
                                    <span
                                        key={i}
                                        className="text-xs px-3 py-1 border border-white/10 rounded-full">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4 mt-6">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    className="flex items-center gap-2 text-sm hover:text-cyan-400 transition">
                                    <FaGithub size={18} />
                                    Code
                                </a>

                                <a
                                    href={project.live}
                                    target="_blank"
                                    className="flex items-center gap-2 text-sm hover:text-cyan-400 transition">
                                    <ExternalLink size={18} />
                                    Live
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
