"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const techs = [
    "Next JS",
    "Tailwind CSS",
    "TypeScript",
    "JavaScript",
    "ShadCN",
    "Three.js",
    "Framer Motion"
];

export default function TechStack() {
    return (
        <section className="relative py-32 px-6 flex flex-col items-center justify-center">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
                className="text-center mb-20"
            >
                <Badge variant="outline" className="mb-6 text-[10px] uppercase tracking-[0.5em] text-blue-400 border-blue-400/30">
                    Interlude
                </Badge>
                <h2 className="text-4xl md:text-6xl font-extralight tracking-tighter">The Toolset</h2>
            </motion.div>

            <div className="flex flex-wrap justify-center gap-8 md:gap-16 max-w-5xl mb-12">
                {techs.map((tech, index) => (
                    <motion.div
                        key={tech}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: index * 0.1,
                            duration: 1,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                        className="flex flex-col items-center group"
                    >
                        <span className="text-lg md:text-2xl font-light text-muted-foreground group-hover:text-white transition-colors duration-500">
                            {tech}
                        </span>
                        <Separator className="w-0 h-[1px] bg-blue-500/50 group-hover:w-full transition-all duration-700 mt-2" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
