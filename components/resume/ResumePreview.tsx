"use client"

import React from 'react'
import type { ResumeData } from './resume.types'

type ResumePreviewProps = {
    resume: ResumeData
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <div className="mt-5">
            <h3 className="text-[11px] font-extrabold tracking-widest text-[#1b140d] uppercase">
                {children}
            </h3>
            <div className="h-px bg-[#e5e3df] mt-2" />
        </div>
    )
}

export const ResumePreview = React.forwardRef<HTMLDivElement, ResumePreviewProps>(function ResumePreview(
    { resume },
    ref
) {
    const p = resume.personal

    return (
        <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
            <div
                ref={ref}
                className="bg-white text-[#111827] rounded-2xl border border-[#e5e3df] shadow-sm mx-auto w-full max-w-[900px]"
            >
                {/* A4-like canvas */}
                <div className="p-8 md:p-10">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-3xl font-black tracking-tight">
                            {p.fullName || 'Your Name'}
                        </h2>
                        <div className="text-sm text-gray-600 flex flex-wrap gap-x-3 gap-y-1">
                            {p.email ? <span>{p.email}</span> : null}
                            {p.phone ? <span>• {p.phone}</span> : null}
                            {p.linkedin ? <span>• {p.linkedin}</span> : null}
                            {p.github ? <span>• {p.github}</span> : null}
                        </div>
                    </div>

                    {resume.education.length ? (
                        <>
                            <SectionTitle>Education</SectionTitle>
                            <div className="mt-3 space-y-3">
                                {resume.education.map((e) => (
                                    <div key={e.id} className="">
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-sm font-bold text-gray-900">{e.institution}</p>
                                                <p className="text-sm text-gray-700">{e.degree}</p>
                                            </div>
                                            {e.year ? (
                                                <p className="text-xs font-semibold text-gray-500">{e.year}</p>
                                            ) : null}
                                        </div>
                                        {e.description ? (
                                            <p className="text-sm text-gray-600 mt-1">{e.description}</p>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}

                    {resume.skills.length ? (
                        <>
                            <SectionTitle>Skills</SectionTitle>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {resume.skills.map((s) => (
                                    <span
                                        key={s}
                                        className="text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded-full px-3 py-1"
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                        </>
                    ) : null}

                    {resume.projects.length ? (
                        <>
                            <SectionTitle>Projects</SectionTitle>
                            <div className="mt-3 space-y-4">
                                {resume.projects.map((proj) => (
                                    <div key={proj.id}>
                                        <div className="flex items-start justify-between gap-4">
                                            <p className="text-sm font-bold text-gray-900">{proj.title}</p>
                                            {proj.link ? (
                                                <p className="text-xs text-gray-500">{proj.link}</p>
                                            ) : null}
                                        </div>
                                        {proj.techStack ? (
                                            <p className="text-xs text-gray-500 mt-0.5">Tech: {proj.techStack}</p>
                                        ) : null}
                                        {proj.description ? (
                                            <ul className="mt-2 text-sm text-gray-700 list-disc pl-5 space-y-1">
                                                <li>{proj.description}</li>
                                            </ul>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}

                    {resume.experience.length ? (
                        <>
                            <SectionTitle>Experience</SectionTitle>
                            <div className="mt-3 space-y-4">
                                {resume.experience.map((x) => (
                                    <div key={x.id}>
                                        <div className="flex items-start justify-between gap-4">
                                            <div>
                                                <p className="text-sm font-bold text-gray-900">{x.company}</p>
                                                <p className="text-sm text-gray-700">{x.role}</p>
                                            </div>
                                            {x.duration ? (
                                                <p className="text-xs font-semibold text-gray-500">{x.duration}</p>
                                            ) : null}
                                        </div>
                                        {x.description ? (
                                            <ul className="mt-2 text-sm text-gray-700 list-disc pl-5 space-y-1">
                                                <li>{x.description}</li>
                                            </ul>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}

                    {resume.certifications.length ? (
                        <>
                            <SectionTitle>Certifications</SectionTitle>
                            <div className="mt-3 space-y-2">
                                {resume.certifications.map((c) => (
                                    <div key={c.id} className="text-sm text-gray-700 flex flex-wrap gap-x-2">
                                        <span className="font-semibold text-gray-900">{c.name}</span>
                                        {c.issuer ? <span className="text-gray-600">• {c.issuer}</span> : null}
                                        {c.year ? <span className="text-gray-600">• {c.year}</span> : null}
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}

                    {resume.researchPapers.length ? (
                        <>
                            <SectionTitle>Research Papers</SectionTitle>
                            <div className="mt-3 space-y-2">
                                {resume.researchPapers.map((r) => (
                                    <div key={r.id} className="text-sm text-gray-700 flex flex-wrap gap-x-2">
                                        <span className="font-semibold text-gray-900">{r.title}</span>
                                        {r.venue ? <span className="text-gray-600">• {r.venue}</span> : null}
                                        {r.year ? <span className="text-gray-600">• {r.year}</span> : null}
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}

                    {resume.achievements.length ? (
                        <>
                            <SectionTitle>Achievements</SectionTitle>
                            <div className="mt-3 space-y-3">
                                {resume.achievements.map((a) => (
                                    <div key={a.id}>
                                        <p className="text-sm font-bold text-gray-900">{a.title}</p>
                                        {a.description ? (
                                            <p className="text-sm text-gray-700 mt-1">{a.description}</p>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}

                    {resume.extracurricular.length ? (
                        <>
                            <SectionTitle>Extracurricular</SectionTitle>
                            <div className="mt-3 space-y-3">
                                {resume.extracurricular.map((e) => (
                                    <div key={e.id}>
                                        <p className="text-sm font-bold text-gray-900">{e.activity}</p>
                                        {e.description ? (
                                            <p className="text-sm text-gray-700 mt-1">{e.description}</p>
                                        ) : null}
                                    </div>
                                ))}
                            </div>
                        </>
                    ) : null}
                </div>
            </div>

            <p className="text-[11px] text-[#9a734c] dark:text-gray-400 mt-4">
                Live preview updates instantly as you edit.
            </p>
        </div>
    )
})
