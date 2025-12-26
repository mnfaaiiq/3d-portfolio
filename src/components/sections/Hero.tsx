"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
    const handleScrollToProjects = () => {
        const projectsSection = document.getElementById("projects");
        projectsSection?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="relative h-screen flex flex-col items-center justify-center px-6 text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-4xl"
            >
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 1 }}
                    className="text-muted-foreground uppercase tracking-[0.3em] text-xs mb-4"
                >
                    Establishment
                </motion.p>
                <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-12 leading-[0.9]">
                    Hi, my name is<br />
                    <span className="text-white bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                        Muhamad Nur Faiq.
                    </span>
                </h1>
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="space-y-6"
                >
                    <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl mx-auto">
                        I'm a Tech Enthusiast specializing in Front End Development exceptional digital experiences.
                    </p>
                    <p className="text-lg md:text-xl text-blue-400/80 font-light tracking-wide italic">
                        Currently I'm kind of like building 3D Websites.
                    </p>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1.5 }}
                className="mt-12"
            >
                <Button
                    onClick={handleScrollToProjects}
                    variant="outline"
                    size="lg"
                    className="rounded-full glass-card text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500 border-white/10 cursor-pointer"
                >
                    Check out my projects
                </Button>
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="absolute bottom-10"
            >
                <div className="w-[1px] h-12 bg-gradient-to-b from-white/20 to-transparent" />
            </motion.div>
        </section>
    );
}
