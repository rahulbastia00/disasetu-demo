"use client"

import { ShieldCheck, Timer } from 'lucide-react'

type QuizHeaderProps = {
    title: string
    timerText: string
    monitoringText: string
}

export function QuizHeader({ title, timerText, monitoringText }: QuizHeaderProps) {
    return (
        <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                    <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[#1b140d] dark:text-white">
                        {title}
                    </h1>
                    <p className="text-sm text-[#9a734c] dark:text-gray-400 mt-2">
                        Answer carefully. This is a demo proctored experience.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="inline-flex items-center gap-2 bg-[#e5e3df]/50 dark:bg-white/10 border border-[#e5e3df] dark:border-gray-800 px-4 py-2.5 rounded-full">
                        <Timer className="w-4 h-4 text-[#9a734c] dark:text-gray-300" />
                        <span className="text-sm font-extrabold tracking-widest text-[#1b140d] dark:text-gray-100">
                            {timerText}
                        </span>
                    </div>

                    <div className="inline-flex items-center gap-2 bg-[#ee8c2b]/10 border border-[#ee8c2b]/20 px-4 py-2.5 rounded-full">
                        <ShieldCheck className="w-4 h-4 text-[#ee8c2b]" />
                        <span className="text-xs font-extrabold tracking-widest text-[#ee8c2b]">
                            {monitoringText}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}
