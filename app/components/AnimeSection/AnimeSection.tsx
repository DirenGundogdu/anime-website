"use client";

import Image from "next/image";
import { InfoCard } from "./InfoCard";
import { useRef } from "react";

interface AnimeSectionProps {
    title: string;
    description: string;
    videoUrl: string;
    bgImages: string[];
}

export function AnimeSection({
    title,
    description,
    videoUrl,
    bgImages,
}: AnimeSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    return (
        <section ref={sectionRef} className="relative bg-black">
            {/* BG görselleri alt alta, her biri tam ekran */}
            {bgImages.map((bg, index) => (
                <div key={index} className={`relative h-screen w-full ${index > 0 ? "-mt-12" : ""}`}>
                    <Image
                        src={bg}
                        alt={`${title} - ${index + 1}`}
                        fill
                        className="object-cover"
                        style={{
                            maskImage: "linear-gradient(to bottom, transparent, white 10%, white 90%, transparent)",
                            WebkitMaskImage: "linear-gradient(to bottom, transparent, white 10%, white 90%, transparent)",
                        }}
                    />
                    <div className="absolute inset-0 bg-black/40" />
                </div>
            ))}

            {/* İçerik — sticky olarak BG'lerin üstünde kalır */}
            <div className="absolute left-0 right-0 top-0 h-full">
                <div className="sticky top-0 h-screen flex items-end pb-10 md:items-center justify-center px-6 lg:px-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-6">
                        <div></div>
                        <InfoCard
                            title={title}
                            description={description}
                            videoUrl={videoUrl}
                            sectionRef={sectionRef}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
