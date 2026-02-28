"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

interface AnimeCardProps {
    title: string;
    imageGroups: string[][]; // her section'ın görselleri ayrı dizi
    score: number;
}

export function AnimeCard({ title, imageGroups, score }: AnimeCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [totalRotation, setTotalRotation] = useState(1440);
    const [currentImage, setCurrentImage] = useState(imageGroups[0][0]);

    const { scrollYProgress } = useScroll();

    useEffect(() => {
        const calculateRotation = () => {
            const pageHeight = document.documentElement.scrollHeight;
            const viewportHeight = window.innerHeight;
            const turns = pageHeight / viewportHeight;
            setTotalRotation(turns * 180); // 180 = daha yavaş dönüş
        };

        calculateRotation();
        window.addEventListener("resize", calculateRotation);
        return () => window.removeEventListener("resize", calculateRotation);
    }, []);

    const rotateY = useTransform(scrollYProgress, [0, 1], [0, totalRotation]);

    useMotionValueEvent(scrollYProgress, "change", (latestScroll) => {
        // Hangi section'dayız? (scroll yüzdesine göre)
        const sectionIndex = Math.min(
            Math.floor(latestScroll * imageGroups.length),
            imageGroups.length - 1
        );
        const currentGroup = imageGroups[sectionIndex];

        // O section içindeki görsel indexi (rotasyona göre)
        const rotation = rotateY.get();
        const imageIndex = Math.floor((Math.abs(rotation) + 90) / 180) % currentGroup.length;

        setCurrentImage(currentGroup[imageIndex]);
    });

    return (
        <div ref={ref} className="perspective-[1000px]">
            <motion.div
                style={{ rotateY, rotateZ: -34 }}
                className="relative h-[200px] w-[140px] md:h-[350px] md:w-[250px] overflow-hidden rounded-2xl shadow-2xl dark:shadow-purple-500/20"
            >
                <Image
                    src={currentImage}
                    alt={title}
                    fill
                    className="object-cover"
                />
            </motion.div>
        </div>
    );
}
