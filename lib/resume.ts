import type { ResumeData } from '@/components/resume/resume.types'

export const RESUME_DRAFT_STORAGE_KEY = 'ds_resume_draft_v1'
export const RESUME_SHARE_PREFIX = 'ds_resume_share_v1:'

export function safeParseResume(json: string | null): ResumeData | null {
    if (!json) return null
    try {
        return JSON.parse(json) as ResumeData
    } catch {
        return null
    }
}

export function createResumeId() {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (crypto as any).randomUUID() as string
    }
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function getSharedResumeKey(id: string) {
    return `${RESUME_SHARE_PREFIX}${id}`
}
