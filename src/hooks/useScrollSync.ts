"use client";

import { useState, useEffect } from "react";

export function useScrollSync() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const scrollElement = document.getElementById("scroll-container");
            if (!scrollElement) return;

            const scrollHeight = scrollElement.scrollHeight - scrollElement.clientHeight;
            const scrolled = scrollElement.scrollTop / scrollHeight;
            setScrollProgress(Math.max(0, Math.min(1, scrolled)));
        };

        const scrollElement = document.getElementById("scroll-container");
        if (scrollElement) {
            scrollElement.addEventListener("scroll", handleScroll);
            return () => scrollElement.removeEventListener("scroll", handleScroll);
        }
    }, []);

    return scrollProgress;
}
