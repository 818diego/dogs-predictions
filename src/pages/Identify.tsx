import { useState } from "react";
import DropZone from "../components/ImageUpload/DropZone";
import BreedCard from "../components/BreedResult/BreedCard";
import { useModel } from "../hooks/useModel";
import { DogBreed } from "../types";

interface PredictionResult {
    breed: DogBreed;
    confidence: number;
}

const TIPS = [
    "Cabeza visible",
    "Cuerpo en el encuadre",
    "Foto nítida",
];

function barColor(confidence: number) {
    if (confidence > 0.7) return "bg-cyan-400";
    if (confidence > 0.3) return "bg-violet-500";
    return "bg-amber-300";
}

export default function Identify() {
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const [predictions, setPredictions] = useState<PredictionResult[] | null>(
        null
    );
    const { isLoading, error, predictImage, setIsLoading } = useModel();

    const handleImageUpload = async (file: File) => {
        try {
            const imageUrl = URL.createObjectURL(file);
            setSelectedImage(imageUrl);
            setPredictions(null);
            setIsLoading(true);

            const img = new Image();
            img.src = imageUrl;

            img.onload = async () => {
                const results = await predictImage(img);
                setIsLoading(false);
                if (results) {
                    setPredictions(results);
                }
            };
        } catch (err) {
            console.error("Error processing image:", err);
            setIsLoading(false);
        }
    };

    const handleNewPrediction = () => {
        setSelectedImage(null);
        setPredictions(null);
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
                <div>
                    <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#0B1020] dark:text-white">
                        Identificar raza
                    </h1>
                    <p className="mt-2 text-sm sm:text-[15px] text-gray-500 dark:text-gray-400 max-w-md">
                        Sube una foto. La CNN predice la raza en el navegador y
                        te muestra cuidados y alimentación.
                    </p>
                </div>
                {selectedImage && (
                    <button
                        type="button"
                        onClick={handleNewPrediction}
                        className="inline-flex items-center self-start rounded-full border border-black/10 dark:border-white/15 px-4 py-1.5 text-[13px] font-medium tracking-wide text-[#0B1020] dark:text-white hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                        Nueva foto
                    </button>
                )}
            </div>

            {error && (
                <div className="mb-6 rounded-2xl bg-red-50 dark:bg-red-900/20 px-4 py-3 text-sm text-red-600 dark:text-red-400">
                    {error}
                </div>
            )}

            {!selectedImage && (
                <div className="space-y-6">
                    <ul className="flex flex-wrap gap-2">
                        {TIPS.map((tip, i) => (
                            <li
                                key={tip}
                                className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-white/5 px-3 py-1.5 text-[12px] text-gray-600 dark:text-gray-300">
                                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0B1020] dark:bg-cyan-400 text-[10px] font-medium text-white dark:text-[#0B1020]">
                                    {i + 1}
                                </span>
                                {tip}
                            </li>
                        ))}
                    </ul>
                    <DropZone
                        onImageUpload={handleImageUpload}
                        isLoading={isLoading}
                    />
                </div>
            )}

            {selectedImage && (
                <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,280px)_1fr] gap-8 lg:gap-12">
                    <div className="space-y-6">
                        <img
                            src={selectedImage}
                            alt="Foto para identificar"
                            className="w-full aspect-square object-cover rounded-2xl"
                        />
                        {predictions && (
                            <div>
                                <h2 className="text-[13px] tracking-wide text-gray-500 dark:text-gray-400 mb-3">
                                    Predicciones
                                </h2>
                                <div className="space-y-3">
                                    {predictions
                                        .filter((p) => p.confidence > 0.01)
                                        .map((prediction, index) => (
                                            <div key={index}>
                                                <div className="flex justify-between items-baseline mb-1">
                                                    <span className="text-sm text-[#0B1020] dark:text-white">
                                                        {prediction.breed
                                                            ? prediction.breed
                                                                  .name
                                                            : "Raza desconocida"}
                                                    </span>
                                                    <span className="text-xs text-gray-500 dark:text-gray-400 tabular-nums">
                                                        {(
                                                            prediction.confidence *
                                                            100
                                                        ).toFixed(1)}
                                                        %
                                                    </span>
                                                </div>
                                                <div className="w-full bg-black/10 dark:bg-white/10 rounded-full h-1.5">
                                                    <div
                                                        className={`${barColor(
                                                            prediction.confidence
                                                        )} h-1.5 rounded-full`}
                                                        style={{
                                                            width: `${Math.max(
                                                                prediction.confidence *
                                                                    100,
                                                                2
                                                            )}%`,
                                                        }}>
                                                        <span className="sr-only">
                                                            {(
                                                                prediction.confidence *
                                                                100
                                                            ).toFixed(1)}
                                                            % de confianza
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        {isLoading ? (
                            <div className="flex min-h-[240px] items-center justify-center">
                                <div className="loader" aria-label="Procesando" />
                            </div>
                        ) : (
                            predictions && (
                                <BreedCard breed={predictions[0].breed} />
                            )
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
