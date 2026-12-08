import Image from "next/image";
import { Inter } from "next/font/google";

import userAvatar from "@/src/assets/avatar.png";

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
});

interface HeaderProps {
    userName: string;
    date: Date;
}

export const Header = ({ userName, date }: HeaderProps) => {
    const firstName = userName.split(" ")[0];
    const greeting = `Bem-vindo de volta, ${firstName}! 👋`;

    return (
        <header
            className={`${inter.className} flex min-w-0 items-center justify-between gap-3 border-b border-[#1E293B] bg-[#0F111A] px-4 py-4 sm:px-6 lg:px-8`}
        >
            <div className="min-w-0">
                <div className="break-words text-sm font-bold leading-5 tracking-[-0.025em] text-[#F1F5F9] sm:text-lg sm:leading-6">
                    {greeting}
                </div>
                <div className="mt-1 text-[11px] font-normal leading-4 tracking-[-0.025em] text-[#94A3B8] sm:text-xs">
                    {date
                        .toLocaleDateString("pt-BR", {
                            weekday: "long",
                            day: "numeric",
                            month: "long",
                        })
                        .replace(/^\w/, (c) => c.toUpperCase())}
                </div>
            </div>

            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#1E293B]">
                <Image
                    src={userAvatar}
                    alt="Usuário"
                    className="h-10 w-10 object-cover"
                    priority
                />
            </div>
        </header>
    );
};
