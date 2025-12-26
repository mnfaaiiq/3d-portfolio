"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [isSending, setIsSending] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;

        setIsSending(true);
        try {
            // Replace with your actual IDs from EmailJS
            // await emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formRef.current, 'YOUR_PUBLIC_KEY');

            // Simulate for now
            await new Promise(resolve => setTimeout(resolve, 2000));
            setIsSuccess(true);
            formRef.current.reset();

            // Reset success state after 3 seconds
            setTimeout(() => setIsSuccess(false), 3000);
        } catch (error) {
            console.error(error);
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section className="relative py-32 px-6 max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="text-center mb-16"
            >
                <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">Let's Talk</h2>
                <p className="text-muted-foreground font-light text-lg">
                    Have a vision? Let's bring it to life in 3D.
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2 }}
            >
                <Card className="glass-card border-white/5">
                    <CardHeader>
                        <CardTitle className="text-2xl">Get in Touch</CardTitle>
                        <CardDescription>
                            Fill out the form below and I'll get back to you as soon as possible.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-xs uppercase tracking-widest text-muted-foreground">
                                        Name
                                    </label>
                                    <Input
                                        required
                                        id="name"
                                        name="user_name"
                                        type="text"
                                        placeholder="Your Name"
                                        className="bg-white/5 border-white/10 focus:border-blue-500/50"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="email" className="text-xs uppercase tracking-widest text-muted-foreground">
                                        Email
                                    </label>
                                    <Input
                                        required
                                        id="email"
                                        name="user_email"
                                        type="email"
                                        placeholder="your@email.com"
                                        className="bg-white/5 border-white/10 focus:border-blue-500/50"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-xs uppercase tracking-widest text-muted-foreground">
                                    Message
                                </label>
                                <Textarea
                                    required
                                    id="message"
                                    name="message"
                                    rows={5}
                                    placeholder="Tell me about your project"
                                    className="bg-white/5 border-white/10 focus:border-blue-500/50 resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={isSending || isSuccess}
                                className="w-full glass-card border border-white/10 hover:bg-white hover:text-black transition-all duration-500 disabled:opacity-50 cursor-pointer"
                                size="lg"
                            >
                                {isSending ? (
                                    <>
                                        <span className="animate-pulse">Sending...</span>
                                    </>
                                ) : isSuccess ? (
                                    <>
                                        <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">
                                            Message Sent ✓
                                        </Badge>
                                    </>
                                ) : (
                                    "Send Message"
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </motion.div>
        </section>
    );
}
