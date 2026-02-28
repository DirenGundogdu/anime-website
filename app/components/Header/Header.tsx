"use client";

import clsx from "clsx";
import { useScrollPosition } from "@/app/hooks/useScrollPosition";
import { MobileMenu } from "./MobileMenu";
import Image from "next/image";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
    const { isScrolled } = useScrollPosition();

    return (
        <header
            className={clsx(
                "fixed left-0 right-0 top-0 z-30 transition-all duration-300 py-1",
                isScrolled
                    ? " backdrop-blur-xs"
                    : "bg-transparent"
            )}
        >
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="md:hidden">
                    <MobileMenu />
                </div>
                <div className="absolute left-1/2 -translate-x-1/2 md:relative md:left-0 md:translate-x-0">
                    <Image src="/logo.png" alt="Logo" width={100} height={100} className="rounded-xl" />
                </div>

                <div className="md:hidden" >
                    <ThemeToggle />
                </div>


                <nav className="hidden md:flex md:items-center md:gap-6">
                    <ThemeToggle />
                </nav>
            </div>
        </header>
    );
}
