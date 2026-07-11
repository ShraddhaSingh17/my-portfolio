import { motion } from "framer-motion";

function Skills() {
    const skills = [
        {
        title: "ServiceNow",
        items: [
            "System Administration",
            "Application Development",
            "Flow Designer",
            "App Engine Studio",
            "Workflow Automation",
            "Reports",
            "REST Integrations",
            "Playbooks",
            "JavaScript",
        ],
    },
    {
        title: "Frontend",
        items: [
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Tailwind CSS",
        ],
    },
    {
        title: "Backend",
        items: [
            "PHP",
            "MySQL",
            "REST APIs",
        ],
    },
    {
        title: "Tools",
        items: [
            "Git",
            "GitHub",
            "VS Code",
            "Postman",
            "Figma",
        ],
    },
];

    return (
        <section
            id="skills"
            className="min-h-screen px-6 py-20 flex items-center">
            <div
                data-aos="zoom-in"
                className="p-6 rounded-2xl border border-white/10 bg-white/5">
                <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-bold text-center mb-16">
                    My <span className="text-cyan-400">Skills</span>
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition">
                            <h3 className="text-2xl font-semibold mb-4 text-cyan-400">
                                {skill.title}
                            </h3>

                            <div className="flex flex-wrap gap-3">
                                {skill.items.map((item, i) => (
                                    <span
                                        key={i}
                                        className="px-4 py-2 text-sm border border-white/10 rounded-full hover:border-cyan-400 transition">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Skills;
