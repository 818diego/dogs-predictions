import { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";

interface DropZoneProps {
    onImageUpload: (file: File) => void;
    isLoading: boolean;
}

export default function DropZone({ onImageUpload, isLoading }: DropZoneProps) {
    const onDrop = useCallback(
        (acceptedFiles: File[]) => {
            if (acceptedFiles.length > 0) {
                onImageUpload(acceptedFiles[0]);
            }
        },
        [onImageUpload]
    );

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            "image/*": [".jpeg", ".jpg", ".png"],
        },
        multiple: false,
        disabled: isLoading,
    });

    return (
        <div
            {...getRootProps()}
            className={`rounded-2xl border border-dashed p-12 sm:p-16 text-center transition-colors
        ${isLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
        ${
            isDragActive
                ? "border-cyan-400 bg-cyan-400/10"
                : "border-black/15 dark:border-white/20 hover:border-cyan-400/80 dark:hover:border-cyan-400/70 bg-white/40 dark:bg-white/5"
        }`}>
            <input {...getInputProps()} />
            <CloudArrowUpIcon className="mx-auto h-10 w-10 text-gray-400 dark:text-gray-500" />
            <p className="mt-3 text-sm text-gray-600 dark:text-gray-300">
                {isDragActive
                    ? "Suelta la imagen aquí"
                    : isLoading
                    ? "Cargando el modelo CNN…"
                    : "Arrastra una foto o haz clic para elegir"}
            </p>
            <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">
                PNG o JPG
            </p>
        </div>
    );
}
