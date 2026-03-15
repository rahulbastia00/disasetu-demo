"use client"

import { useMemo, useState } from 'react'
import { X } from 'lucide-react'

type SkillTagInputProps = {
    value: string[]
    onChange: (value: string[]) => void
    placeholder?: string
}

function normalizeSkill(input: string) {
    return input.trim().replace(/\s+/g, ' ')
}

export function SkillTagInput({ value, onChange, placeholder = 'Add a skill and press Enter…' }: SkillTagInputProps) {
    const [draft, setDraft] = useState('')

    const skills = useMemo(() => value ?? [], [value])

    const addSkill = (raw: string) => {
        const s = normalizeSkill(raw)
        if (!s) return
        if (skills.some((x) => x.toLowerCase() === s.toLowerCase())) return
        onChange([...skills, s])
        setDraft('')
    }

    const removeSkill = (skill: string) => {
        onChange(skills.filter((s) => s !== skill))
    }

    return (
        <div>
            <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                    <span
                        key={s}
                        className="inline-flex items-center gap-2 rounded-full bg-[#ee8c2b]/10 text-[#ee8c2b] border border-[#ee8c2b]/20 px-3 py-1 text-xs font-bold"
                    >
                        {s}
                        <button
                            type="button"
                            onClick={() => removeSkill(s)}
                            className="hover:opacity-80"
                            aria-label={`Remove ${s}`}
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    </span>
                ))}
            </div>

            <div className="mt-3">
                <input
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            e.preventDefault()
                            addSkill(draft)
                        }
                        if (e.key === ',' || e.key === 'Tab') {
                            if (!draft.trim()) return
                            e.preventDefault()
                            addSkill(draft)
                        }
                    }}
                    placeholder={placeholder}
                    className="w-full h-10 rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 px-4 text-sm text-[#1b140d] dark:text-gray-100 placeholder:text-[#9a734c] dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ee8c2b]/30"
                />
            </div>
        </div>
    )
}
