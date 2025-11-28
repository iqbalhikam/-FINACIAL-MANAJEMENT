"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"

// interface HeaderProps {
    
// }
const Header = ({ children }: { children: React.ReactNode }) => {
    return (
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
            <SidebarTrigger />
            <h1 className="text-lg font-semibold">{children}</h1>
        </header>
    );
}

export default Header;
