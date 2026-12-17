import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { ThemeProvider } from "../../context/ThemeContext";

interface LayoutProps {
    children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
    const { pathname } = useLocation();
    const isHome = pathname === "/";

    return (
        <ThemeProvider>
            <div
                className={
                    isHome
                        ? "relative h-dvh overflow-hidden bg-[#F6F3EE] dark:bg-[#0B1020] transition-colors"
                        : "min-h-screen bg-[#F6F3EE] dark:bg-[#0B1020] transition-colors"
                }>
                <Navbar overlay={isHome} />
                <main className={isHome ? "h-dvh" : "max-w-6xl mx-auto px-4 sm:px-6 py-10"}>
                    {children}
                </main>
            </div>
        </ThemeProvider>
    );
}
