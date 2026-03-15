"use client"

import { useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'react-hot-toast'
import { ResumeToolbar } from '@/components/resume/ResumeToolbar'
import { ResumeEditorPanel } from '@/components/resume/ResumeEditorPanel'
import { ResumePreview } from '@/components/resume/ResumePreview'
import type { ResumeData } from '@/components/resume/resume.types'
import { DEMO_AI_RESUME, EMPTY_RESUME } from '@/components/resume/resume.demo'
import {
    RESUME_DRAFT_STORAGE_KEY,
    createResumeId,
    getSharedResumeKey,
    safeParseResume,
} from '@/lib/resume'

export default function ResumeBuilderPage() {
    const previewRef = useRef<HTMLDivElement | null>(null)

    const [resume, setResume] = useState<ResumeData>(EMPTY_RESUME)
    const [aiLoading, setAiLoading] = useState(false)
    const [shareUrl, setShareUrl] = useState<string | undefined>(undefined)

    useEffect(() => {
        if (typeof window === 'undefined') return
        const draft = safeParseResume(window.localStorage.getItem(RESUME_DRAFT_STORAGE_KEY))
        if (draft) setResume(draft)
    }, [])

    const onBuildWithAI = async () => {
        try {
            setAiLoading(true)
            await new Promise((r) => setTimeout(r, 900))
            setResume(DEMO_AI_RESUME)
            toast.success('AI resume draft generated (demo)')
        } finally {
            setAiLoading(false)
        }
    }

    const onSave = () => {
        if (typeof window === 'undefined') return
        window.localStorage.setItem(RESUME_DRAFT_STORAGE_KEY, JSON.stringify(resume))
        toast.success('Resume saved')
    }

    const onDownload = async () => {
        try {
            if (!previewRef.current) {
                toast.error('Preview not ready')
                return
            }

            const { default: html2pdf } = await import('html2pdf.js')

            const element = previewRef.current
            const filename = `${(resume.personal.fullName || 'resume').replace(/\s+/g, '-')}.pdf`

            await html2pdf()
                .set({
                    margin: [10, 10, 10, 10],
                    filename,
                    image: { type: 'jpeg', quality: 0.98 },
                    html2canvas: { scale: 2, useCORS: true },
                    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
                })
                .from(element)
                .save()
        } catch {
            toast.error('PDF export failed')
        }
    }

    const onShare = () => {
        if (typeof window === 'undefined') return

        const id = createResumeId()
        window.localStorage.setItem(getSharedResumeKey(id), JSON.stringify(resume))

        const url = `${window.location.origin}/resume/view/${id}`
        setShareUrl(url)
        toast.success('Share link created')
    }

    const stats = useMemo(() => {
        const sectionsFilled = [
            resume.personal.fullName || resume.personal.email ? 1 : 0,
            resume.education.length ? 1 : 0,
            resume.skills.length ? 1 : 0,
            resume.projects.length ? 1 : 0,
            resume.experience.length ? 1 : 0,
        ].reduce((a, b) => a + b, 0)
        return { sectionsFilled }
    }, [resume])

    return (
        <div className="w-full font-sans text-[#1b140d] dark:text-gray-100">
            <div className="flex flex-col gap-6">
                <ResumeToolbar
                    title="AI Resume Builder"
                    description="Create a professional resume using your verified profile data."
                    aiLoading={aiLoading}
                    onBuildWithAI={onBuildWithAI}
                    onSave={onSave}
                    onDownload={onDownload}
                    onShare={onShare}
                    shareUrl={shareUrl}
                />

                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                    <div className="xl:col-span-5">
                        <div className="mb-4 rounded-2xl bg-[#ee8c2b]/10 border border-[#ee8c2b]/20 p-4">
                            <p className="text-[10px] font-extrabold tracking-widest text-[#ee8c2b]">LIVE EDITOR</p>
                            <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-1">
                                Sections filled: <span className="font-black text-[#1b140d] dark:text-white">{stats.sectionsFilled}</span>
                            </p>
                        </div>
                        <ResumeEditorPanel resume={resume} onChange={setResume} />
                    </div>

                    <div className="xl:col-span-7">
                        <div className="mb-4 rounded-2xl bg-white/70 dark:bg-[#221910]/70 border border-[#e5e3df] dark:border-gray-800 p-4">
                            <p className="text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">LIVE PREVIEW</p>
                            <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-1">
                                A4 board preview (export uses this canvas).
                            </p>
                        </div>
                        <ResumePreview ref={previewRef} resume={resume} />
                    </div>
                </div>
            </div>
        </div>
    )
}
