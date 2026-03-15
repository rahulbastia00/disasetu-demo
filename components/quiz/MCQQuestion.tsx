"use client"

import { CheckCircle2 } from 'lucide-react'

export type MCQOption = {
    id: string
    label: string
}

type MCQQuestionProps = {
    index: number
    question: string
    options: MCQOption[]
    value?: string
    onChange: (value: string) => void
}

export function MCQQuestion({ index, question, options, value, onChange }: MCQQuestionProps) {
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

                {value ? (
                    <div className="inline-flex items-center gap-2 rounded-full border border-green-100 dark:border-green-900/40 bg-green-50 dark:bg-green-900/20 px-3 py-1.5 text-[10px] font-extrabold tracking-widest text-green-700 dark:text-green-300">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        ANSWERED
                    </div>
                ) : null}
            </div>

            <div className="mt-6 space-y-3">
                {options.map((opt) => {
                    const checked = value === opt.id
                    return (
                        <label
                            key={opt.id}
                            className={`flex items-center gap-3 rounded-2xl border p-4 cursor-pointer transition-all ${checked
                                ? 'border-[#ee8c2b]/40 bg-[#ee8c2b]/10'
                                : 'border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 hover:border-[#ee8c2b]/30'
                                }`}
                        >
                            <input
                                type="radio"
                                name={`q-${index}`}
                                checked={checked}
                                onChange={() => onChange(opt.id)}
                                className="h-4 w-4 accent-[#ee8c2b]"
                            />
                            <span className="text-sm font-semibold text-[#1b140d] dark:text-gray-100">
                                {opt.label}
                            </span>
                        </label>
                    )
                })}
            </div>
        </div>
    )
}
