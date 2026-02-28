"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

export function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="text-zinc-900 dark:text-white md:hidden"
                aria-label="Menüyü aç"
            >
                <Menu size={28} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
                            onClick={() => setIsOpen(false)}
                        />

                        <motion.aside
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed left-0 top-0 z-50 flex h-full w-72 flex-col bg-zinc-900 p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between">
                                <Image src="/logo.png" alt="Logo" width={100} height={100} className="rounded-2xl" />
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="text-zinc-400 transition-colors hover:text-white"
                                    aria-label="Menüyü kapat"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            <nav className="mt-8 flex flex-col gap-4">
                            </nav>
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
