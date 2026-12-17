import { DogBreed } from "../../types";

interface BreedCardProps {
    breed: DogBreed | null;
}

export default function BreedCard({ breed }: BreedCardProps) {
    if (!breed) {
        return (
            <p className="text-center text-sm text-red-500 py-4">
                Información de raza no disponible
            </p>
        );
    }

    return (
        <article className="rounded-2xl bg-white/60 dark:bg-white/5 p-6 sm:p-8">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B1020] dark:text-white">
                {breed.name}
            </h2>

            <section className="mt-8">
                <h3 className="text-[13px] tracking-wide text-gray-500 dark:text-gray-400 mb-3">
                    Características
                </h3>
                <ul className="space-y-2">
                    {breed.characteristics.map((char) => (
                        <li
                            key={char}
                            className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
                            <span
                                aria-hidden
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                            />
                            {char}
                        </li>
                    ))}
                </ul>
            </section>

            <section className="mt-8">
                <h3 className="text-[13px] tracking-wide text-gray-500 dark:text-gray-400 mb-3">
                    Cuidados
                </h3>
                <dl className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <div>
                        <dt className="inline font-medium text-[#0B1020] dark:text-white">
                            Aseo.{" "}
                        </dt>
                        <dd className="inline">{breed.care.grooming}</dd>
                    </div>
                    <div>
                        <dt className="inline font-medium text-[#0B1020] dark:text-white">
                            Ejercicio.{" "}
                        </dt>
                        <dd className="inline">{breed.care.exercise}</dd>
                    </div>
                    <div>
                        <dt className="inline font-medium text-[#0B1020] dark:text-white">
                            Entrenamiento.{" "}
                        </dt>
                        <dd className="inline">{breed.care.training}</dd>
                    </div>
                </dl>
            </section>

            <section className="mt-8">
                <h3 className="text-[13px] tracking-wide text-gray-500 dark:text-gray-400 mb-3">
                    Alimentación
                </h3>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    {breed.diet.recommendations.map((rec) => (
                        <li key={rec} className="flex items-start gap-2.5">
                            <span
                                aria-hidden
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-500"
                            />
                            {rec}
                        </li>
                    ))}
                </ul>
                <p className="mt-3 text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-medium text-[#0B1020] dark:text-white">
                        Frecuencia.{" "}
                    </span>
                    {breed.diet.frequency}
                </p>
                <p className="mt-1 text-sm text-gray-700 dark:text-gray-300">
                    <span className="font-medium text-[#0B1020] dark:text-white">
                        Porciones.{" "}
                    </span>
                    {breed.diet.portions}
                </p>
            </section>
        </article>
    );
}
