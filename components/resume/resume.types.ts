export type PersonalInfo = {
    fullName: string
    email: string
    phone: string
    linkedin: string
    github: string
}

export type EducationItem = {
    id: string
    institution: string
    degree: string
    year: string
    description: string
}

export type ProjectItem = {
    id: string
    title: string
    description: string
    techStack: string
    link: string
}

export type ExperienceItem = {
    id: string
    company: string
    role: string
    duration: string
    description: string
}

export type CertificationItem = {
    id: string
    name: string
    issuer: string
    year: string
}

export type ResearchPaperItem = {
    id: string
    title: string
    venue: string
    year: string
}

export type AchievementItem = {
    id: string
    title: string
    description: string
}

export type ExtracurricularItem = {
    id: string
    activity: string
    description: string
}

export type ResumeData = {
    personal: PersonalInfo
    education: EducationItem[]
    skills: string[]
    projects: ProjectItem[]
    experience: ExperienceItem[]
    certifications: CertificationItem[]
    researchPapers: ResearchPaperItem[]
    achievements: AchievementItem[]
    extracurricular: ExtracurricularItem[]
}
