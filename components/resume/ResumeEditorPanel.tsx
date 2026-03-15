"use client"

import type React from 'react'
import { Trash2, Plus } from 'lucide-react'
import type {
    AchievementItem,
    CertificationItem,
    EducationItem,
    ExperienceItem,
    ExtracurricularItem,
    ProjectItem,
    ResearchPaperItem,
    ResumeData,
} from './resume.types'
import { ResumeSectionCard } from './ResumeSectionCard'
import { SkillTagInput } from './SkillTagInput'

function newId(prefix: string) {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return `${prefix}-${(crypto as any).randomUUID()}`
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

type ResumeEditorPanelProps = {
    resume: ResumeData
    onChange: (resume: ResumeData) => void
}

export function ResumeEditorPanel({ resume, onChange }: ResumeEditorPanelProps) {
    const updatePersonal = (patch: Partial<ResumeData['personal']>) => {
        onChange({ ...resume, personal: { ...resume.personal, ...patch } })
    }

    const updateList = <T extends { id: string }>(key: keyof ResumeData, items: T[]) => {
        onChange({ ...resume, [key]: items } as ResumeData)
    }

    const removeItem = <T extends { id: string }>(key: keyof ResumeData, id: string) => {
        const list = (resume[key] as unknown as T[]).filter((x) => x.id !== id)
        updateList(key, list)
    }

    const sectionButton = (label: string, onClick: () => void) => (
        <button
            type="button"
            onClick={onClick}
            className="inline-flex items-center gap-2 bg-[#ee8c2b]/10 text-[#ee8c2b] border border-[#ee8c2b]/20 px-3 py-2 rounded-2xl text-xs font-bold hover:opacity-90 transition-all"
        >
            <Plus className="w-4 h-4" />
            {label}
        </button>
    )

    const removeButton = (onClick: () => void) => (
        <button
            type="button"
            onClick={onClick}
            className="inline-flex items-center gap-2 text-xs font-bold text-red-600 hover:text-red-700"
        >
            <Trash2 className="w-4 h-4" />
            Remove
        </button>
    )

    const field = (label: string, input: React.ReactNode) => (
        <div className="space-y-2">
            <p className="text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">
                {label}
            </p>
            {input}
        </div>
    )

    const textInput = (value: string, onValue: (v: string) => void, placeholder?: string) => (
        <input
            value={value}
            onChange={(e) => onValue(e.target.value)}
            placeholder={placeholder}
            className="w-full h-10 rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 px-4 text-sm text-[#1b140d] dark:text-gray-100 placeholder:text-[#9a734c] dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ee8c2b]/30"
        />
    )

    const textarea = (value: string, onValue: (v: string) => void, placeholder?: string) => (
        <textarea
            value={value}
            onChange={(e) => onValue(e.target.value)}
            rows={4}
            placeholder={placeholder}
            className="w-full rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 px-4 py-3 text-sm text-[#1b140d] dark:text-gray-100 placeholder:text-[#9a734c] dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ee8c2b]/30"
        />
    )

    return (
        <div className="space-y-6">
            <ResumeSectionCard title="Personal Information" description="Basic details shown on your resume.">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {field('FULL NAME', textInput(resume.personal.fullName, (v) => updatePersonal({ fullName: v }), 'Your name'))}
                    {field('EMAIL', textInput(resume.personal.email, (v) => updatePersonal({ email: v }), 'you@example.com'))}
                    {field('PHONE', textInput(resume.personal.phone, (v) => updatePersonal({ phone: v }), '+91 …'))}
                    {field('LINKEDIN', textInput(resume.personal.linkedin, (v) => updatePersonal({ linkedin: v }), 'linkedin.com/in/...'))}
                    {field('GITHUB', textInput(resume.personal.github, (v) => updatePersonal({ github: v }), 'github.com/...'))}
                </div>
            </ResumeSectionCard>

            <ResumeSectionCard
                title="Education"
                description="Add degrees, institutions, and highlights."
                right={sectionButton('Add Education', () => {
                    const item: EducationItem = {
                        id: newId('edu'),
                        institution: '',
                        degree: '',
                        year: '',
                        description: '',
                    }
                    updateList('education', [...resume.education, item])
                })}
            >
                <div className="space-y-5">
                    {resume.education.length === 0 ? (
                        <p className="text-sm text-[#9a734c] dark:text-gray-400">No education items yet.</p>
                    ) : null}
                    {resume.education.map((e) => (
                        <div key={e.id} className="rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-xs font-black">Education</p>
                                {removeButton(() => removeItem<EducationItem>('education', e.id))}
                            </div>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {field('INSTITUTION', textInput(e.institution, (v) => updateList('education', resume.education.map((x) => x.id === e.id ? { ...x, institution: v } : x))))}
                                {field('DEGREE', textInput(e.degree, (v) => updateList('education', resume.education.map((x) => x.id === e.id ? { ...x, degree: v } : x))))}
                                {field('YEAR', textInput(e.year, (v) => updateList('education', resume.education.map((x) => x.id === e.id ? { ...x, year: v } : x)), '2027'))}
                                {field('DESCRIPTION', textarea(e.description, (v) => updateList('education', resume.education.map((x) => x.id === e.id ? { ...x, description: v } : x)), 'Key coursework, GPA, achievements…'))}
                            </div>
                        </div>
                    ))}
                </div>
            </ResumeSectionCard>

            <ResumeSectionCard title="Skills" description="Add skills and show them as tags.">
                <SkillTagInput value={resume.skills} onChange={(skills) => onChange({ ...resume, skills })} />
            </ResumeSectionCard>

            <ResumeSectionCard
                title="Projects"
                description="Add projects with tech stack and links."
                right={sectionButton('Add Project', () => {
                    const item: ProjectItem = {
                        id: newId('proj'),
                        title: '',
                        description: '',
                        techStack: '',
                        link: '',
                    }
                    updateList('projects', [...resume.projects, item])
                })}
            >
                <div className="space-y-5">
                    {resume.projects.length === 0 ? (
                        <p className="text-sm text-[#9a734c] dark:text-gray-400">No projects yet.</p>
                    ) : null}
                    {resume.projects.map((p) => (
                        <div key={p.id} className="rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-xs font-black">Project</p>
                                {removeButton(() => removeItem<ProjectItem>('projects', p.id))}
                            </div>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {field('TITLE', textInput(p.title, (v) => updateList('projects', resume.projects.map((x) => x.id === p.id ? { ...x, title: v } : x))))}
                                {field('LINK', textInput(p.link, (v) => updateList('projects', resume.projects.map((x) => x.id === p.id ? { ...x, link: v } : x)), 'https://…'))}
                                {field('TECH STACK', textInput(p.techStack, (v) => updateList('projects', resume.projects.map((x) => x.id === p.id ? { ...x, techStack: v } : x)), 'Next.js, FastAPI…'))}
                                {field('DESCRIPTION', textarea(p.description, (v) => updateList('projects', resume.projects.map((x) => x.id === p.id ? { ...x, description: v } : x)), 'Impact, scale, metrics…'))}
                            </div>
                        </div>
                    ))}
                </div>
            </ResumeSectionCard>

            <ResumeSectionCard
                title="Experience / Internships"
                description="Add roles and responsibilities."
                right={sectionButton('Add Experience', () => {
                    const item: ExperienceItem = {
                        id: newId('exp'),
                        company: '',
                        role: '',
                        duration: '',
                        description: '',
                    }
                    updateList('experience', [...resume.experience, item])
                })}
            >
                <div className="space-y-5">
                    {resume.experience.length === 0 ? (
                        <p className="text-sm text-[#9a734c] dark:text-gray-400">No experience yet.</p>
                    ) : null}
                    {resume.experience.map((x) => (
                        <div key={x.id} className="rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-xs font-black">Experience</p>
                                {removeButton(() => removeItem<ExperienceItem>('experience', x.id))}
                            </div>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {field('COMPANY', textInput(x.company, (v) => updateList('experience', resume.experience.map((i) => i.id === x.id ? { ...i, company: v } : i))))}
                                {field('ROLE', textInput(x.role, (v) => updateList('experience', resume.experience.map((i) => i.id === x.id ? { ...i, role: v } : i))))}
                                {field('DURATION', textInput(x.duration, (v) => updateList('experience', resume.experience.map((i) => i.id === x.id ? { ...i, duration: v } : i)), 'Jun 2025 – Aug 2025'))}
                                {field('DESCRIPTION', textarea(x.description, (v) => updateList('experience', resume.experience.map((i) => i.id === x.id ? { ...i, description: v } : i))))}
                            </div>
                        </div>
                    ))}
                </div>
            </ResumeSectionCard>

            <ResumeSectionCard
                title="Certifications"
                description="Add certificates, issuers, and year."
                right={sectionButton('Add Certification', () => {
                    const item: CertificationItem = {
                        id: newId('cert'),
                        name: '',
                        issuer: '',
                        year: '',
                    }
                    updateList('certifications', [...resume.certifications, item])
                })}
            >
                <div className="space-y-5">
                    {resume.certifications.length === 0 ? (
                        <p className="text-sm text-[#9a734c] dark:text-gray-400">No certifications yet.</p>
                    ) : null}
                    {resume.certifications.map((c) => (
                        <div key={c.id} className="rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-xs font-black">Certification</p>
                                {removeButton(() => removeItem<CertificationItem>('certifications', c.id))}
                            </div>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {field('CERTIFICATE NAME', textInput(c.name, (v) => updateList('certifications', resume.certifications.map((i) => i.id === c.id ? { ...i, name: v } : i))))}
                                {field('ISSUER', textInput(c.issuer, (v) => updateList('certifications', resume.certifications.map((i) => i.id === c.id ? { ...i, issuer: v } : i))))}
                                {field('YEAR', textInput(c.year, (v) => updateList('certifications', resume.certifications.map((i) => i.id === c.id ? { ...i, year: v } : i)), '2025'))}
                            </div>
                        </div>
                    ))}
                </div>
            </ResumeSectionCard>

            <ResumeSectionCard
                title="Research Papers"
                description="Add publications (demo)."
                right={sectionButton('Add Paper', () => {
                    const item: ResearchPaperItem = {
                        id: newId('paper'),
                        title: '',
                        venue: '',
                        year: '',
                    }
                    updateList('researchPapers', [...resume.researchPapers, item])
                })}
            >
                <div className="space-y-5">
                    {resume.researchPapers.length === 0 ? (
                        <p className="text-sm text-[#9a734c] dark:text-gray-400">No papers yet.</p>
                    ) : null}
                    {resume.researchPapers.map((r) => (
                        <div key={r.id} className="rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-xs font-black">Paper</p>
                                {removeButton(() => removeItem<ResearchPaperItem>('researchPapers', r.id))}
                            </div>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {field('TITLE', textInput(r.title, (v) => updateList('researchPapers', resume.researchPapers.map((i) => i.id === r.id ? { ...i, title: v } : i))))}
                                {field('JOURNAL / CONFERENCE', textInput(r.venue, (v) => updateList('researchPapers', resume.researchPapers.map((i) => i.id === r.id ? { ...i, venue: v } : i))))}
                                {field('YEAR', textInput(r.year, (v) => updateList('researchPapers', resume.researchPapers.map((i) => i.id === r.id ? { ...i, year: v } : i)), '2025'))}
                            </div>
                        </div>
                    ))}
                </div>
            </ResumeSectionCard>

            <ResumeSectionCard
                title="Achievements"
                description="Awards, milestones, highlights."
                right={sectionButton('Add Achievement', () => {
                    const item: AchievementItem = {
                        id: newId('ach'),
                        title: '',
                        description: '',
                    }
                    updateList('achievements', [...resume.achievements, item])
                })}
            >
                <div className="space-y-5">
                    {resume.achievements.length === 0 ? (
                        <p className="text-sm text-[#9a734c] dark:text-gray-400">No achievements yet.</p>
                    ) : null}
                    {resume.achievements.map((a) => (
                        <div key={a.id} className="rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-xs font-black">Achievement</p>
                                {removeButton(() => removeItem<AchievementItem>('achievements', a.id))}
                            </div>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {field('TITLE', textInput(a.title, (v) => updateList('achievements', resume.achievements.map((i) => i.id === a.id ? { ...i, title: v } : i))))}
                                {field('DESCRIPTION', textarea(a.description, (v) => updateList('achievements', resume.achievements.map((i) => i.id === a.id ? { ...i, description: v } : i))))}
                            </div>
                        </div>
                    ))}
                </div>
            </ResumeSectionCard>

            <ResumeSectionCard
                title="Extracurricular Activities"
                description="Volunteering, clubs, community."
                right={sectionButton('Add Activity', () => {
                    const item: ExtracurricularItem = {
                        id: newId('extra'),
                        activity: '',
                        description: '',
                    }
                    updateList('extracurricular', [...resume.extracurricular, item])
                })}
            >
                <div className="space-y-5">
                    {resume.extracurricular.length === 0 ? (
                        <p className="text-sm text-[#9a734c] dark:text-gray-400">No activities yet.</p>
                    ) : null}
                    {resume.extracurricular.map((e) => (
                        <div key={e.id} className="rounded-2xl border border-[#e5e3df] dark:border-gray-800 bg-[#fcfaf8] dark:bg-white/5 p-4">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-xs font-black">Activity</p>
                                {removeButton(() => removeItem<ExtracurricularItem>('extracurricular', e.id))}
                            </div>
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                                {field('ACTIVITY', textInput(e.activity, (v) => updateList('extracurricular', resume.extracurricular.map((i) => i.id === e.id ? { ...i, activity: v } : i))))}
                                {field('DESCRIPTION', textarea(e.description, (v) => updateList('extracurricular', resume.extracurricular.map((i) => i.id === e.id ? { ...i, description: v } : i))))}
                            </div>
                        </div>
                    ))}
                </div>
            </ResumeSectionCard>
        </div>
    )
}
