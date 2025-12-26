"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const socials = [
    { icon: MessageCircle, href: "http://wa.me/6285640744928", label: "WhatsApp" },
    { icon: Instagram, href: "https://instagram.com/mfaaiiq_", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com/in/muhamad-nur-faiq", label: "LinkedIn" }
];

export default function Footer() {
    return (
        <footer className="relative py-12 px-6 border-t border-white/5">
            <div className="max-w-7xl mx-auto">
                <Separator className="mb-8 bg-white/5" />

                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-center md:text-left"
                    >
                        <p className="text-xs tracking-widest text-muted-foreground uppercase mb-2">
                            © 2025 Muhamad Nur Faiq
                        </p>
                        <p className="text-xs text-muted-foreground/60">
                            Established in code. Crafted with precision.
                        </p>
                    </motion.div>

                    <div className="flex items-center gap-4">
                        {socials.map((social, index) => {
                            const Icon = social.icon;
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.2 }}
                                >
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="relative group text-muted-foreground hover:text-white transition-all duration-300"
                                        asChild
                                    >
                                        <a
                                            href={social.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={social.label}
                                        >
                                            <div className="absolute inset-0 bg-blue-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <Icon size={20} className="relative z-10" />
                                        </a>
                                    </Button>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </footer>
    );
}
