"use client";

import { useState } from "react";
import Image from "next/image";
import { Inter } from "next/font/google";
import dashboardIcon from "@/src/assets/dashboard-icon.png";
import transactionsIcon from "@/src/assets/transactions-icon.png";
import logo from "@/src/assets/logo.png";
import Link from "next/link";
import { Logout } from "./logout";
import { usePathname } from "next/navigation";

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
});

export const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    const pathname = usePathname();

    return (
        <>
            {!isOpen && (
                <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    aria-label="Abrir menu"
                    aria-expanded={isOpen}
                    className="fixed bottom-6 left-6 z-[60] flex h-10 w-10 items-center justify-center rounded-full bg-[#9333EA]/70 text-white shadow-lg shadow-purple-900/30 backdrop-blur-sm transition-all duration-200 hover:bg-[#9333EA] hover:scale-105 active:scale-95 md:hidden"
                >
                    ☰
                </button>
            )}

            {isOpen && (
                <button
                    type="button"
                    onClick={closeMenu}
                    aria-label="Fechar menu"
                    className="fixed inset-0 z-40 bg-black/60 md:hidden"
                />
            )}

            <aside
                className={`${inter.className} fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-[#1E293B] bg-[#0F111A] text-[#F1F5F9] transition-transform duration-300 ease-in-out ${
                    isOpen ? "translate-x-0" : "-translate-x-full"
                } md:translate-x-0`}
            >
                <div className="flex items-center justify-between gap-3 px-6 py-6">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-[#9333EA] px-2.5 py-4">
                            <Image src={logo} alt="FinTrack" priority />
                        </div>

                        <p className="text-xl font-bold leading-5 tracking-[-0.025em]">
                            FinTrack
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={closeMenu}
                        aria-label="Fechar menu"
                        className="text-2xl text-[#94A3B8] md:hidden cursor-pointer"
                    >
                        ×
                    </button>
                </div>

                <nav className="flex flex-1 flex-col gap-2 px-4 py-4">
                    <Link
                        href="/"
                        onClick={closeMenu}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                            pathname === "/"
                                ? "bg-[#9333EA] text-white"
                                : "text-[#94A3B8] hover:bg-[#9333EA]/10 hover:text-white"
                        }`}
                    >
                        <Image src={dashboardIcon} alt="" />
                        <span className="text-base font-medium">Dashboard</span>
                    </Link>

                    <Link
                        href="/transactions"
                        onClick={closeMenu}
                        className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 transition-colors ${
                            pathname === "/transactions"
                                ? "bg-[#9333EA] text-white"
                                : "text-[#94A3B8] hover:bg-[#9333EA]/10 hover:text-white"
                        }`}
                    >
                        <Image src={transactionsIcon} alt="" />
                        <span className="text-base font-medium">
                            Transações
                        </span>
                    </Link>
                </nav>

                <div className="mt-auto border-t border-[#1E293B] px-6 py-6">
                    <Logout />
                </div>
            </aside>
        </>
    );
};
