import type { ResumeData } from './resume.types'

export const EMPTY_RESUME: ResumeData = {
    personal: {
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        github: '',
    },
    education: [],
    skills: [],
    projects: [],
    experience: [],
    certifications: [],
    researchPapers: [],
    achievements: [],
    extracurricular: [],
}

export const DEMO_AI_RESUME: ResumeData = {
    personal: {
        fullName: 'Rahul Bastia',
        email: 'rahul.demo@student.com',
        phone: '+91 98765 43210',
        linkedin: 'linkedin.com/in/rahul-bastia',
        github: 'github.com/rahul-bastia',
    },
    education: [
        {
            id: 'edu-1',
            institution: 'Demo Institute of Technology',
            degree: 'B.Tech CSE (Artificial Intelligence)',
            year: '2027',
            description: 'Focused on AI systems, distributed systems, and production-grade full-stack development.',
        },
    ],
    skills: ['Python', 'FastAPI', 'Next.js', 'System Design', 'SQL', 'Docker', 'React', 'Testing'],
    projects: [
        {
            id: 'proj-1',
            title: 'Resume Skill Verification Quiz System',
            description: 'Generated role-specific quizzes to validate claimed resume skills and produced confidence scores.',
            techStack: 'Next.js, FastAPI, Playwright',
            link: 'https://example.com',
        },
        {
            id: 'proj-2',
            title: 'WhatsApp Automation System',
            description: 'Automated workflows for follow-ups, reminders, and support triage with reliable scheduling and logs.',
            techStack: 'Python, FastAPI, Redis',
            link: 'https://example.com',
        },
    ],
    experience: [
        {
            id: 'exp-1',
            company: 'Dishasetu (Demo)',
            role: 'Automation Intern',
            duration: 'Jun 2025 – Aug 2025',
            description: 'Built automation pipelines, improved reliability with retries/monitoring, and shipped dashboards for ops visibility.',
        },
    ],
    certifications: [
        {
            id: 'cert-1',
            name: 'Advanced Backend Patterns',
            issuer: 'Designer Hub',
            year: '2025',
        },
    ],
    researchPapers: [
        {
            id: 'res-1',
            title: 'Reliable Tool-Augmented AI Workflows',
            venue: 'DemoConf',
            year: '2025',
        },
    ],
    achievements: [
        {
            id: 'ach-1',
            title: 'Top 5% Employability Score',
            description: 'Maintained consistent performance across projects, quizzes, and mentor reviews.',
        },
    ],
    extracurricular: [
        {
            id: 'extra-1',
            activity: 'Hackathon Mentor',
            description: 'Mentored teams on architecture, debugging, and presentation strategy.',
        },
    ],
}
