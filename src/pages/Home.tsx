import { Link } from "react-router-dom";
import { breeds } from "../data/breeds";

export default function Home() {
    return (
        <section className="relative h-full overflow-hidden">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(34,211,238,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_at_70%_45%,rgba(34,211,238,0.08),transparent_52%)]"
            />

            <div
                aria-hidden
                className="pointer-events-none absolute right-[-8%] top-[12%] h-[84%] w-[min(52vw,640px)]"
                style={{
                    maskImage:
                        "linear-gradient(to right, transparent, black 28%), linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
                    maskComposite: "intersect",
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent, black 28%), linear-gradient(to bottom, transparent, black 18%, black 82%, transparent)",
                    WebkitMaskComposite: "source-in",
                }}>
                <img
                    src="/identity.jpg"
                    alt=""
                    className="h-full w-full object-cover object-left opacity-30 grayscale mix-blend-multiply dark:opacity-45 dark:mix-blend-luminosity dark:grayscale-0"
                />
            </div>

            <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-8">
                <h1 className="max-w-5xl text-center font-serif text-[2.35rem] sm:text-6xl lg:text-[4.75rem] font-medium leading-[1.08] tracking-[-0.02em] text-[#0B1020] dark:text-white">
                    <span className="animate-fade-up inline-block">
                        Identifica.
                    </span>{" "}
                    <span
                        className="animate-fade-up inline-block"
                        style={{ animationDelay: "140ms" }}>
                        Conoce.
                    </span>{" "}
                    <span
                        className="animate-fade-up inline-block"
                        style={{ animationDelay: "280ms" }}>
                        Cuida<span className="text-violet-500 dark:text-cyan-400">.</span>
                    </span>
                </h1>

                <p
                    className="animate-fade-up mt-6 max-w-md text-center text-sm sm:text-[15px] leading-relaxed text-gray-500 dark:text-gray-400"
                    style={{ animationDelay: "380ms" }}>
                    Predicción de raza con IA en tu navegador. Características,
                    cuidados y alimentación para tu perro.
                </p>

                <Link
                    to="/identify"
                    className="animate-fade-up mt-9 inline-flex items-center gap-2 rounded-full bg-[#0B1020] dark:bg-white text-white dark:text-[#0B1020] px-6 py-2.5 text-sm font-medium tracking-wide hover:opacity-90 transition-opacity"
                    style={{ animationDelay: "480ms" }}>
                    Identificar raza
                    <span aria-hidden className="text-base leading-none">
                        →
                    </span>
                </Link>

                <dl
                    className="animate-fade-up mt-14 flex max-w-3xl items-stretch justify-center divide-x divide-black/10 dark:divide-white/15"
                    style={{ animationDelay: "560ms" }}>
                    <Stat
                        value={`${breeds.length}+`}
                        label="Razas de perros"
                    />
                    <Stat value="IA CNN" label="Predicción en el navegador" />
                    <Stat value="Ficha" label="Características de la raza" />
                    <Stat value="Cuidados" label="Aseo, ejercicio y dieta" />
                </dl>
            </div>
        </section>
    );
}

function Stat({ value, label }: { value: string; label: string }) {
    return (
        <div className="px-3 sm:px-8 py-1 text-center">
            <dt className="font-serif text-base sm:text-xl font-medium text-[#0B1020] dark:text-white tracking-tight">
                {value}
            </dt>
            <dd className="mt-1 text-[10px] sm:text-xs tracking-wide text-gray-500 dark:text-gray-400 leading-snug max-w-[9.5rem] mx-auto">
                {label}
            </dd>
        </div>
    );
}
