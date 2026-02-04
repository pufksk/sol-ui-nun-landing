"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

interface CanvasScrollProps {
    frameCount: number;
    framePath: string;
}

export const CanvasScroll: React.FC<CanvasScrollProps> = ({ frameCount, framePath }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll();
    const [images, setImages] = useState<HTMLImageElement[]>([]);

    // Preload images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = new Array(frameCount); // Initialize with size
        let loadedCount = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Adjusting for the specific filename pattern provided
            const frameIndex = i.toString().padStart(3, "0");
            img.src = `${framePath}/ezgif-frame-${frameIndex}.jpg`;
            img.onload = () => {
                loadedCount++;
                loadedImages[i - 1] = img; // Store in correct index
                if (loadedCount === frameCount) {
                    setImages([...loadedImages]);
                }
                // If the first frame is loaded, we can trigger a re-render
                if (i === 1) {
                    setImages([...loadedImages]);
                }
            };
        }
    }, [frameCount, framePath]);

    // Map scroll progress to frame index (0 to 22 for 23 frames)
    // We'll use 120 virtual frames for the narrative, but map back to the 23 physical ones
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

    useEffect(() => {
        const render = () => {
            const ctx = canvasRef.current?.getContext("2d");
            if (!ctx || images.length === 0) return;

            const currentFrame = Math.floor(frameIndex.get());
            const img = images[currentFrame];

            if (img) {
                // Clear canvas
                ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

                // Center and scale image (contained)
                const canvas = ctx.canvas;
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;

                ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
            }
        };

        // Render loop
        const unsubscribe = frameIndex.on("change", () => {
            requestAnimationFrame(render);
        });

        // Initial render
        render();

        return () => unsubscribe();
    }, [images, frameIndex]);

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="fixed inset-0 w-full h-screen -z-10 bg-forest-deep">
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover pointer-events-none"
            />
        </div>
    );
};
