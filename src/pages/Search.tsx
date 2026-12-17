import { useState } from "react";
import { breeds } from "../data/breeds";
import BreedCard from "../components/BreedResult/BreedCard";
import { DogBreed } from "../types";

export default function Search() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<DogBreed[]>([]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setQuery(value);
        if (value.trim() === "") {
            setResults([]);
        } else {
            const filtered = breeds.filter((breed) =>
                breed.name.toLowerCase().includes(value.toLowerCase())
            );
            setResults(filtered);
        }
    };

    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-center text-[#0B1020] dark:text-white">
                Buscar raza
            </h1>
            <p className="mt-2 text-center text-sm sm:text-[15px] text-gray-500 dark:text-gray-400">
                Escribe el nombre en inglés para ver características, cuidados y
                alimentación.
            </p>

            <label className="sr-only" htmlFor="breed-search">
                Buscar raza
            </label>
            <input
                id="breed-search"
                type="search"
                value={query}
                onChange={handleSearch}
                placeholder="Labrador Retriever"
                className="mt-8 w-full rounded-full border border-black/10 dark:border-white/15 bg-white/70 dark:bg-white/5 px-5 py-3 text-[#0B1020] dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/80 transition"
            />

            <div className="mt-10 space-y-6">
                {results.length > 0
                    ? results.map((breed) => (
                          <BreedCard key={breed.id} breed={breed} />
                      ))
                    : query && (
                          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                              No hay razas con ese nombre.
                          </p>
                      )}
            </div>
        </div>
    );
}
