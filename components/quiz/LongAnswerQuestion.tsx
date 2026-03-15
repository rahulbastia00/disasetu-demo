"use client"

import { CheckCircle2 } from 'lucide-react'

type LongAnswerQuestionProps = {
    index: number
    question: string
    value?: string
    onChange: (value: string) => void
}

export function LongAnswerQuestion({ index, question, value, onChange }: LongAnswerQuestionProps) {
    const answered = Boolean(value && value.trim().length > 0)

    return (
        <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 md:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">
                        QUESTION {index}
                    </p>
                    <h3 className="text-base md:text-lg font-black text-[#1b140d] dark:text-white mt-2">
                        {question}
                    </h3>
                </div>

                {answered ? (
                    <div className="inline-flex items-center gap-2 rounded-full border border-green-100 dark:border-green-900/40 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 text-[10px] font-extrabold tracking-widest text-green-700 dark:text-green-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        DRAFTED
                    </div>
                ) : null}
            </div>

            <div className="mt-6">
                <textarea
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    rows={7}
                    placeholder="Write a detailed response..."
                    className="w-full rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 px-4 py-3 text-sm text-[#1b140d] dark:text-gray-100 placeholder:text-[#9a734c] dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ee8c2b]/30"
                />
                <p className="text-[11px] text-[#9a734c] dark:text-gray-400 mt-2">
                    Tip: Keep it structured (overview → approach → trade-offs → monitoring).
                </p>
            </div>
        </div>
    )
}
