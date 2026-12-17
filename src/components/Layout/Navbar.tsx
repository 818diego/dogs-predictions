import { HomeIcon, CameraIcon } from "@heroicons/react/24/outline";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { Search } from "lucide-react";

function BrandLogo() {
    return (
        <Link
            to="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            aria-label="Dogs Predictions — Inicio">
            <img
                src="/app-icon.jpg"
                alt=""
                className="h-8 w-8 rounded-md object-cover"
            />
            <span className="hidden sm:block text-[13px] font-medium tracking-wide text-gray-900 dark:text-white">
                Dogs Predictions
            </span>
        </Link>
    );
}

interface NavbarProps {
    overlay?: boolean;
}

export default function Navbar({ overlay = false }: NavbarProps) {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;

    const linkClass = (path: string) =>
        `inline-flex items-center px-2 py-1 text-[13px] tracking-wide transition-colors whitespace-nowrap
        ${
            isActive(path)
                ? "font-medium text-gray-900 dark:text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
        }`;

    return (
        <nav
            className={
                overlay
                    ? "absolute inset-x-0 top-0 z-40 bg-transparent"
                    : "sticky top-0 z-40 bg-[#F6F3EE]/80 dark:bg-[#0B1020]/80 border-b border-black/5 dark:border-white/10 backdrop-blur-sm transition-colors"
            }>
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center h-16 gap-2">
                    <div className="justify-self-start">
                        <BrandLogo />
                    </div>

                    <div className="hidden md:flex items-center justify-center gap-5">
                        <Link to="/" className={linkClass("/")}>
                            Inicio
                        </Link>
                        <Link to="/identify" className={linkClass("/identify")}>
                            Identificar
                        </Link>
                        <Link to="/search" className={linkClass("/search")}>
                            Buscar
                        </Link>
                    </div>

                    <div className="justify-self-end col-start-3 flex items-center gap-2 sm:gap-3">
                        <div className="flex md:hidden items-center gap-1">
                            <Link to="/" className={linkClass("/")} aria-label="Inicio">
                                <HomeIcon className="h-5 w-5" aria-hidden />
                            </Link>
                            <Link
                                to="/identify"
                                className={linkClass("/identify")}
                                aria-label="Identificar">
                                <CameraIcon className="h-5 w-5" aria-hidden />
                            </Link>
                            <Link
                                to="/search"
                                className={linkClass("/search")}
                                aria-label="Buscar">
                                <Search className="h-5 w-5" aria-hidden />
                            </Link>
                        </div>
                        <Link
                            to="/identify"
                            className="hidden sm:inline-flex items-center rounded-full bg-[#0B1020] dark:bg-cyan-400 text-white dark:text-[#0B1020] px-4 py-1.5 text-[13px] font-medium tracking-wide hover:opacity-90 transition-opacity">
                            Identificar raza
                        </Link>
                        <ThemeToggle />
                    </div>
                </div>
            </div>
        </nav>
    );
}
