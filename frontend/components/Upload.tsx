"use client";

import { useState } from "react";

interface UploadProps {
    onGenerate: (file: File, context: string) => void;
    isLoading: boolean;
}

export default function Upload({ onGenerate, isLoading }: UploadProps) {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [context, setContext] = useState("");
    const [isDragging, setIsDragging] = useState(false);

    const handleFile = (selectedFile: File) => {
        if (selectedFile && selectedFile.type.startsWith("image/")) {
            setFile(selectedFile);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(selectedFile);
        }
    };

    const onDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const onDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const onDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (file) {
            onGenerate(file, context);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div
                className={`relative border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200 ease-in-out ${isDragging
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-slate-300 hover:border-indigo-400 hover:bg-slate-50"
                    }`}
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => document.getElementById("fileInput")?.click()}
            >
                {preview ? (
                    <div className="relative group">
                        <img
                            src={preview}
                            alt="Preview"
                            className="max-h-80 mx-auto rounded-lg shadow-sm object-contain"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                            <p className="text-white font-medium">Click to change image</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-slate-500 space-y-4">
                        <div className="mx-auto h-16 w-16 text-indigo-100 bg-indigo-50 rounded-full flex items-center justify-center">
                            <svg
                                className="h-8 w-8 text-indigo-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                                />
                            </svg>
                        </div>
                        <div>
                            <p className="text-lg font-medium text-slate-900">
                                Drop your image here, or <span className="text-indigo-600">browse</span>
                            </p>
                            <p className="text-sm mt-1">Supports PNG, JPG, JPEG</p>
                        </div>
                    </div>
                )}
                <input
                    id="fileInput"
                    type="file"
                    accept="image/png, image/jpeg"
                    className="hidden"
                    onChange={(e) => e.target.files && handleFile(e.target.files[0])}
                />
            </div>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div>
                    <label
                        htmlFor="context"
                        className="block text-sm font-medium text-slate-700 mb-2"
                    >
                        Context Keyword (Optional)
                    </label>
                    <div className="relative rounded-md shadow-sm">
                        <input
                            type="text"
                            id="context"
                            value={context}
                            onChange={(e) => setContext(e.target.value)}
                            placeholder="e.g., Instagram, LinkedIn, Product Page"
                            className="block w-full rounded-lg border-slate-300 pl-4 pr-12 py-3 focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm text-slate-900 placeholder:text-slate-400"
                        />
                    </div>
                    <p className="mt-2 text-sm text-slate-500">
                        Adding context helps the AI generate more relevant captions for your specific use case.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={!file || isLoading}
                    className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white transition-all duration-200 ${!file || isLoading
                            ? "bg-slate-300 cursor-not-allowed"
                            : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-md active:bg-indigo-800"
                        }`}
                >
                    {isLoading ? (
                        <span className="flex items-center">
                            <svg
                                className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                            >
                                <circle
                                    className="opacity-25"
                                    cx="12"
                                    cy="12"
                                    r="10"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                ></circle>
                                <path
                                    className="opacity-75"
                                    fill="currentColor"
                                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                ></path>
                            </svg>
                            Generating Magic...
                        </span>
                    ) : (
                        "Generate Captions"
                    )}
                </button>
            </form>
        </div>
    );
}
