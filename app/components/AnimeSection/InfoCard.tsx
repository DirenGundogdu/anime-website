import { useMotionValueEvent, useScroll } from "framer-motion";
import { useRef } from "react";

interface InfoCardProps {
    title: string;
    description: string;
    videoUrl: string;
    sectionRef: React.RefObject<HTMLElement | null>;
}

export function InfoCard({ title, description, videoUrl, sectionRef }: InfoCardProps) {
    function getYouTubeId(url: string): string | null {
        const match = url.match(
            /(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/
        );
        return match ? match[1] : null;
    }
    const youtubeId = getYouTubeId(videoUrl);

    const textRef = useRef<HTMLParagraphElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (textRef.current) {
            const maxScroll = textRef.current.scrollHeight - textRef.current.clientHeight;
            textRef.current.scrollTop = latest * maxScroll;
        }
    });

    return (
        <div className="w-full max-w-full md:max-w-md rounded-2xl border border-white/10 bg-white/10 p-6 shadow-2xl backdrop-blur-xl dark:bg-black/20">
            <h2 className="text-3xl font-bold text-white">{title}</h2>

            <div className="mt-4 overflow-hidden rounded-xl">
                {youtubeId ? (
                    <iframe
                        src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&controls=0&showinfo=0&rel=0&modestbranding=1&disablekb=1&iv_load_policy=3`}
                        title={title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full min-h-[225px] pointer-events-none"
                    />
                ) : (
                    <video src={videoUrl} controls className="h-full w-full" />
                )}
            </div>

            <p
                ref={textRef}
                className="mt-3 max-h-40 overflow-hidden text-sm leading-relaxed text-zinc-200 pr-2"
            >
                {description}
            </p>


        </div>
    );
}
