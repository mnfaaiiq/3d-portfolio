"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const projects = [
    {
        title: "Cinematic Narrative",
        description: "A scroll-driven 3D storytelling experience built with R3F and GSAP.",
        tags: ["Next.js", "Three.js", "GSAP"],
        link: "https://3d-storytelling.vercel.app",
        github: "https://github.com/mnfaaiiq/3d-storytelling"
    },
    {
        title: "Ethereal NFT Gallery",
        description: "Immersive 3D gallery for digital collectibles with spatial audio.",
        tags: ["React", "R3F", "Typescript"],
        link: "https://3d-nft-flax.vercel.app",
        github: "https://github.com/mnfaaiiq/3D-NFT"
    },
    {
        title: "Minimal Productivity",
        description: "A high-performance Kanban board with fluid drag-and-drop interactions.",
        tags: ["Next.js", "Dnd-kit", "Zustand"],
        link: "https://kanban-productivity.vercel.app",
        github: "https://github.com/mnfaaiiq/kanban-productivity"
    }
];

export default function Projects() {
    return (
        <section id="projects" className="relative py-20 px-6 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="mb-16"
            >
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Selected Works</h2>
                <Separator className="w-20 h-[2px] bg-blue-500/50" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.2, duration: 0.8 }}
                        whileHover={{ y: -10 }}
                    >
                        <Card className="group relative glass-card overflow-hidden border-white/5 h-full flex flex-col">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <CardHeader className="relative z-10">
                                <CardTitle className="text-2xl font-semibold group-hover:text-blue-400 transition-colors">
                                    {project.title}
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="relative z-10 flex-grow">
                                <CardDescription className="text-muted-foreground font-light leading-relaxed">
                                    {project.description}
                                </CardDescription>
                            </CardContent>

                            <CardFooter className="relative z-10 flex flex-col gap-4 items-start">
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map(tag => (
                                        <Badge key={tag} variant="secondary" className="text-[10px] uppercase tracking-widest bg-white/5 border border-white/10 hover:bg-white/10">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2 w-full">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-muted-foreground hover:text-white"
                                        asChild
                                    >
                                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                                            <Github size={20} />
                                        </a>
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="text-muted-foreground hover:text-white"
                                        asChild
                                    >
                                        <a href={project.link} target="_blank" rel="noopener noreferrer">
                                            <ExternalLink size={20} />
                                        </a>
                                    </Button>
                                </div>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </div>

            <motion.div
                className="mt-20 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
            >
                <Button variant="link" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground hover:text-white group" asChild>
                    <a href="https://github.com/mnfaaiiq" target="_blank" rel="noopener noreferrer">
                        See all on GitHub
                        <span className="w-0 h-[1px] bg-white group-hover:w-full transition-all duration-300 block" />
                    </a>
                </Button>
            </motion.div>
        </section>
    );
}
