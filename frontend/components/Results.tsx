"use client";

import { useState } from "react";

interface ResultsProps {
    altText: string;
    caption: string;
}

export default function Results({ altText, caption }: ResultsProps) {
    const [copiedAlt, setCopiedAlt] = useState(false);
    const [copiedCaption, setCopiedCaption] = useState(false);

    const copyToClipboard = (text: string, setCopied: (val: boolean) => void) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Generated Results</h2>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Success
                </span>
            </div>

            <div className="grid gap-6">
                {/* Alt Text Card */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-semibold text-slate-900">Alt Text</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                Optimized for screen readers and accessibility
                            </p>
                        </div>
                        <button
                            onClick={() => copyToClipboard(altText, setCopiedAlt)}
                            className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ${copiedAlt
                                    ? "bg-green-600 text-white focus:ring-green-500"
                                    : "bg-white text-indigo-600 border-indigo-200 hover:bg-indigo-50 focus:ring-indigo-500"
                                }`}
                        >
                            {copiedAlt ? (
                                <>
                                    <svg className="mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Copied
                                </>
                            ) : (
                                <>
                                    <svg className="mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                    </svg>
                                    Copy Text
                                </>
                            )}
                        </button>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 text-slate-800 font-mono text-sm leading-relaxed">
                        {altText}
                    </div>
                </div>

                {/* Caption Card */}
                <div className="bg-slate-50 rounded-xl border border-slate-200 p-6 transition-all hover:shadow-md">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-semibold text-slate-900">Detailed Caption</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                SEO-friendly description for social media
                            </p>
                        </div>
                        <button
                            onClick={() => copyToClipboard(caption, setCopiedCaption)}
                            className={`inline-flex items-center px-3 py-1.5 border border-transparent text-xs font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all ${copiedCaption
                                    ? "bg-green-600 text-white focus:ring-green-500"
                                    : "bg-white text-indigo-600 border-indigo-200 hover:bg-indigo-50 focus:ring-indigo-500"
                                }`}
                        >
                            {copiedCaption ? (
                                <>
                                    <svg className="mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Copied
                                </>
                            ) : (
                                <>
                                    <svg className="mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                                    </svg>
                                    Copy Text
                                </>
                            )}
                        </button>
                    </div>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 text-slate-800 whitespace-pre-wrap leading-relaxed">
                        {caption}
                    </div>
                </div>
            </div>
        </div>
    );
}
