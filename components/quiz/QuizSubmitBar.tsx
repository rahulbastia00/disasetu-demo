"use client"

import { Loader2, Send } from 'lucide-react'

type QuizSubmitBarProps = {
    answeredCount: number
    totalCount: number
    submitting: boolean
    onSubmit: () => void
}

export function QuizSubmitBar({ answeredCount, totalCount, submitting, onSubmit }: QuizSubmitBarProps) {
    return (
        <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-5 md:p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="text-sm font-black text-[#1b140d] dark:text-white">Ready to submit?</p>
                    <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-1">
                        {answeredCount}/{totalCount} questions answered.
                    </p>
                </div>

                <button
                    type="button"
                    disabled={submitting}
                    onClick={onSubmit}
                    className="inline-flex items-center justify-center gap-2 bg-[#ee8c2b] text-white px-6 py-3 rounded-2xl font-black tracking-widest text-[11px] shadow-lg shadow-[#ee8c2b]/25 hover:opacity-90 transition-all disabled:opacity-60"
                >
                    {submitting ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            SUBMITTING
                        </>
                    ) : (
                        <>
                            <Send className="w-4 h-4" />
                            SUBMIT QUIZ
                        </>
                    )}
                </button>
            </div>
        </div>
    )
}
