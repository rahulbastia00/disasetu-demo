"use client"

import { useEffect, useMemo, useRef, useState } from 'react'
import { useParams } from 'next/navigation'
import { ResumePreview } from '@/components/resume/ResumePreview'
import type { ResumeData } from '@/components/resume/resume.types'
import { EMPTY_RESUME } from '@/components/resume/resume.demo'
import { getSharedResumeKey, safeParseResume } from '@/lib/resume'

export default function PublicResumeViewPage() {
    const params = useParams<{ id: string }>()
    const id = useMemo(() => params?.id || '', [params])

    const previewRef = useRef<HTMLDivElement | null>(null)
    const [resume, setResume] = useState<ResumeData>(EMPTY_RESUME)
    const [notFound, setNotFound] = useState(false)

    useEffect(() => {
        if (typeof window === 'undefined') return
        if (!id) return

        const parsed = safeParseResume(window.localStorage.getItem(getSharedResumeKey(id)))
        queueMicrotask(() => {
            if (!parsed) {
                setNotFound(true)
                return
            }

            setResume(parsed)
            setNotFound(false)
        })
    }, [id])

    return (
        <div className="min-h-screen bg-[#E3DED1] dark:bg-[#1b140d] font-sans">
            <div className="max-w-[1100px] mx-auto px-4 py-10">
                <div className="mb-6">
                    <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[#1b140d] dark:text-white">
                        Public Resume View
                    </h1>
                    <p className="text-sm text-[#9a734c] dark:text-gray-400 mt-2">
                        Read-only view • ID: {id || '—'}
                    </p>
                </div>

                {notFound ? (
                    <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
                        <p className="text-sm font-bold text-[#1b140d] dark:text-white">Resume not found</p>
                        <p className="text-sm text-[#9a734c] dark:text-gray-400 mt-2">
                            This share link is a demo and only works on the same browser where it was created.
                        </p>
                    </div>
                ) : (
                    <ResumePreview ref={previewRef} resume={resume} />
                )}
            </div>
        </div>
    )
}
