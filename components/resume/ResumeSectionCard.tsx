"use client"

import type { ReactNode } from 'react'

type ResumeSectionCardProps = {
    title: string
    description?: string
    right?: ReactNode
    children: ReactNode
}

export function ResumeSectionCard({ title, description, right, children }: ResumeSectionCardProps) {
    return (
        <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-sm md:text-base font-black text-[#1b140d] dark:text-white">
                        {title}
                    </h3>
                    {description ? (
                        <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-1">{description}</p>
                    ) : null}
                </div>
                {right ? <div className="shrink-0">{right}</div> : null}
            </div>

            <div className="mt-5">{children}</div>
        </div>
    )
}
