"use client"

import { useMemo } from 'react'
import { Bot, Download, Save, Share2, Copy } from 'lucide-react'

type ResumeToolbarProps = {
    title: string
    description: string
    aiLoading: boolean
    onBuildWithAI: () => void
    onSave: () => void
    onDownload: () => void
    onShare: () => void
    shareUrl?: string
}

export function ResumeToolbar({
    title,
    description,
    aiLoading,
    onBuildWithAI,
    onSave,
    onDownload,
    onShare,
    shareUrl,
}: ResumeToolbarProps) {
    const shareHostHint = useMemo(() => {
        if (!shareUrl) return ''
        try {
            const u = new URL(shareUrl, typeof window !== 'undefined' ? window.location.origin : 'http://localhost')
            return u.pathname
        } catch {
            return shareUrl
        }
    }, [shareUrl])

    return (
        <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                    <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[#1b140d] dark:text-white">
                        {title}
                    </h1>
                    <p className="text-sm text-[#9a734c] dark:text-gray-400 mt-2">{description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <button
                        type="button"
                        onClick={onBuildWithAI}
                        disabled={aiLoading}
                        className="inline-flex items-center gap-2 bg-[#1b140d] text-white px-4 py-2.5 rounded-full text-sm font-bold hover:bg-black transition-all dark:bg-white dark:text-[#1b140d] dark:hover:bg-gray-200 disabled:opacity-60"
                    >
                        <Bot className={`w-4 h-4 ${aiLoading ? 'animate-pulse' : ''}`} />
                        {aiLoading ? 'Building…' : 'Build Resume with AI'}
                    </button>

                    <button
                        type="button"
                        onClick={onSave}
                        className="inline-flex items-center gap-2 bg-white dark:bg-[#221910] border border-[#e5e3df] dark:border-gray-800 text-[#1b140d] dark:text-gray-100 px-4 py-2.5 rounded-full text-sm font-bold shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:opacity-90 transition-all"
                    >
                        <Save className="w-4 h-4" />
                        Save Resume
                    </button>

                    <button
                        type="button"
                        onClick={onDownload}
                        className="inline-flex items-center gap-2 bg-white dark:bg-[#221910] border border-[#e5e3df] dark:border-gray-800 text-[#1b140d] dark:text-gray-100 px-4 py-2.5 rounded-full text-sm font-bold shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:opacity-90 transition-all"
                    >
                        <Download className="w-4 h-4" />
                        Download PDF
                    </button>

                    <button
                        type="button"
                        onClick={onShare}
                        className="inline-flex items-center gap-2 bg-[#ee8c2b] text-white px-4 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#ee8c2b]/25 hover:opacity-90 transition-all"
                    >
                        <Share2 className="w-4 h-4" />
                        Share Resume
                    </button>
                </div>
            </div>

            {shareUrl ? (
                <div className="mt-5 rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div>
                        <p className="text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">
                            PUBLIC LINK
                        </p>
                        <p className="text-sm font-bold text-[#1b140d] dark:text-white mt-1 break-all">
                            {shareHostHint}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={async () => {
                            try {
                                await navigator.clipboard.writeText(shareUrl)
                            } catch {
                                // ignore
                            }
                        }}
                        className="inline-flex items-center justify-center gap-2 bg-[#e5e3df]/60 dark:bg-white/10 text-[#1b140d] dark:text-gray-100 px-4 py-2.5 rounded-2xl text-xs font-bold hover:opacity-90 transition-all"
                    >
                        <Copy className="w-4 h-4" />
                        Copy link
                    </button>
                </div>
            ) : null}
        </div>
    )
}
