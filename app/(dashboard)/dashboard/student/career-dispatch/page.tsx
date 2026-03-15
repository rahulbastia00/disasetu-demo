"use client"

import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import {
    Download,
    Share2,
    ChevronRight,
    Flame,
    Layers,
    Code2,
    ClipboardCheck,
    Briefcase,
    Star,
} from 'lucide-react'
import { setIsQuizActive } from '@/lib/quiz'

type SkillBreakdownItem = {
    label: string
    value: number
}

type TipItem = {
    title: string
    description: string
    points: string
}

const DEMO = {
    desScore: {
        value: 780,
        max: 1000,
        label: 'HIGH EMPLOYABILITY',
        captionTop: 'You are in the top 15% of candidates this month.',
        captionBottom: 'Keep up the momentum!',
    },
    softSkills: {
        scoreLabel: '85/100',
        items: [
            { label: 'React', value: 90 },
            { label: 'Node.js', value: 75 },
            { label: 'Express.js', value: 80 },
            { label: 'MongoDB', value: 95 },
        ] satisfies SkillBreakdownItem[],
    },
    technical: {
        scoreLabel: '72/100',
        highlight: 'STRONG IN BACKEND ARCHITECTURE',
    },
    projects: {
        scoreLabel: '90/100',
        badges: ['VERIFIED', '2 INTERNS', 'OPEN SOURCE'],
    },
    trend: {
        months: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'],
        // 0..100 scale (demo)
        points: [18, 28, 42, 30, 60, 48],
        label: '6 MONTH PERFORMANCE',
    },
    mentor: {
        score: 7.8,
        name: 'Rahul Sharma',
        title: 'Sr. HR Specialist',
        feedback:
            'Excellent grasp of system design concepts. Could work on condensing answers during rapid-fire rounds.',
        secondName: 'Anita Desai',
        secondTitle: 'Product Manager',
        secondFeedback:
            'Strong collaboration skills shown during the weekend hackathon. Very proactive communicator.',
    },
    scoreSudharein: {
        title: 'Score Sudharein',
        subtitle: 'Top tips to boost your employability this week:',
        tips: [
            {
                title: 'Technical Skills',
                description: 'Complete the “Advanced Python Patterns” course (+40 pts)',
                points: '+40 pts',
            },
            {
                title: 'Soft Skills',
                description: 'Schedule a mock interview with an HR mentor (+25 pts)',
                points: '+25 pts',
            },
            {
                title: 'Projects',
                description: 'Contribute 1 PR to a verified open source repo (+15 pts)',
                points: '+15 pts',
            },
        ] satisfies TipItem[],
    },
}

function clamp(n: number, min: number, max: number) {
    return Math.max(min, Math.min(max, n))
}

function ProgressRow({ label, value }: SkillBreakdownItem) {
    const safeValue = clamp(value, 0, 100)

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between">
                <p className="text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">
                    {label}
                </p>
                <p className="text-xs font-bold text-[#1b140d]/70 dark:text-gray-300">{safeValue}%</p>
            </div>
            <div className="h-2 rounded-full bg-[#e5e3df] dark:bg-gray-800 overflow-hidden">
                <div
                    className="h-full rounded-full bg-[#ee8c2b]"
                    style={{ width: `${safeValue}%` }}
                />
            </div>
        </div>
    )
}

function ScoreRing({ value, max }: { value: number; max: number }) {
    const pct = max > 0 ? clamp((value / max) * 100, 0, 100) : 0
    const radius = 44
    const circumference = 2 * Math.PI * radius
    const dash = (pct / 100) * circumference

    return (
        <div className="relative w-48 h-48">
            <svg className="w-48 h-48 -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="#f3ede7"
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="dark:stroke-gray-800"
                />
                <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    stroke="#ee8c2b"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${dash} ${circumference}`}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-5xl font-black text-[#1b140d] dark:text-white leading-none">{value}</p>
                <p className="text-sm font-bold text-[#9a734c] dark:text-gray-400">/ {max}</p>
            </div>
        </div>
    )
}

function TrendChart({ points, months }: { points: number[]; months: string[] }) {
    const width = 720
    const height = 160
    const paddingX = 18
    const paddingY = 18

    const safePoints = points.length ? points : [0]

    const xStep = safePoints.length > 1 ? (width - paddingX * 2) / (safePoints.length - 1) : 0

    const toY = (v: number) => {
        const clamped = clamp(v, 0, 100)
        const usable = height - paddingY * 2
        return paddingY + (1 - clamped / 100) * usable
    }

    const path = safePoints
        .map((v, i) => {
            const x = paddingX + i * xStep
            const y = toY(v)
            return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
        })
        .join(' ')

    return (
        <div className="w-full">
            <div className="w-full overflow-hidden">
                <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full h-[170px]"
                    role="img"
                    aria-label="Score trend chart"
                    preserveAspectRatio="none"
                >
                    <defs>
                        <linearGradient id="trend" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#ee8c2b" stopOpacity="0.55" />
                            <stop offset="100%" stopColor="#ee8c2b" stopOpacity="1" />
                        </linearGradient>
                        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#ee8c2b" stopOpacity="0.12" />
                            <stop offset="100%" stopColor="#ee8c2b" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {/* subtle baseline */}
                    <path
                        d={`M ${paddingX} ${height - paddingY} L ${width - paddingX} ${height - paddingY}`}
                        stroke="#ede7e0"
                        strokeWidth="2"
                        className="dark:stroke-gray-800"
                        fill="none"
                    />

                    {/* filled area */}
                    <path
                        d={`${path} L ${width - paddingX} ${height - paddingY} L ${paddingX} ${height - paddingY} Z`}
                        fill="url(#trendFill)"
                    />

                    {/* main line */}
                    <path
                        d={path}
                        stroke="url(#trend)"
                        strokeWidth="4"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            <div className="mt-3 grid grid-cols-6 text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">
                {months.slice(0, 6).map((m) => (
                    <div key={m} className="text-center">
                        {m}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function CareerDispatchPage() {
    const router = useRouter()

    return (
        <div className="w-full font-sans text-[#1b140d] dark:text-gray-100">
            {/* Header */}
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight">DES Score Analysis</h1>
                    <p className="text-sm text-[#9a734c] dark:text-gray-400 mt-2">
                        Detailed breakdown of your employability metrics and growth.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={() => toast.success('Demo: Share link generated')}
                        className="inline-flex items-center gap-2 bg-white dark:bg-[#221910] border border-[#e5e3df] dark:border-gray-800 text-[#1b140d] dark:text-gray-100 px-4 py-2.5 rounded-full text-sm font-bold shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:opacity-90 transition-all"
                    >
                        <Share2 className="w-4 h-4" />
                        Share Report
                    </button>
                    <button
                        type="button"
                        onClick={() => toast.success('Demo: PDF download started')}
                        className="inline-flex items-center gap-2 bg-[#ee8c2b] text-white px-4 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#ee8c2b]/25 hover:opacity-90 transition-all"
                    >
                        <Download className="w-4 h-4" />
                        Download PDF
                    </button>
                </div>
            </div>

            {/* Main grid */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-8 items-start">
                {/* Left content */}
                <div className="xl:col-span-9 flex flex-col gap-6">
                    {/* Top cards */}
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                        {/* DES score */}
                        <div className="xl:col-span-7 bg-white dark:bg-[#221910] rounded-[1.5rem] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
                            <div className="flex flex-col md:flex-row md:items-center gap-8">
                                <ScoreRing value={DEMO.desScore.value} max={DEMO.desScore.max} />
                                <div className="flex-1 text-center md:text-left">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ee8c2b]/10 text-[#ee8c2b] text-xs font-extrabold tracking-widest">
                                        {DEMO.desScore.label}
                                    </div>
                                    <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-4">
                                        {DEMO.desScore.captionTop}
                                    </p>
                                    <p className="text-xs text-[#9a734c] dark:text-gray-400">
                                        {DEMO.desScore.captionBottom}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Soft skills */}
                        <div className="xl:col-span-3 bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h2 className="text-sm font-black">Tech Stack</h2>
                                </div>
                                <p className="text-xs font-black text-[#ee8c2b]">{DEMO.softSkills.scoreLabel}</p>
                            </div>

                            <div className="mt-5 space-y-4">
                                {DEMO.softSkills.items.map((item) => (
                                    <ProgressRow key={item.label} label={item.label} value={item.value} />
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={() => toast.success('Demo: Full breakdown coming soon')}
                                className="w-full mt-6 bg-[#e5e3df]/60 dark:bg-white/10 text-[#1b140d] dark:text-gray-100 py-3 rounded-2xl text-[11px] font-black tracking-widest hover:opacity-90 transition-all"
                            >
                                VIEW FULL BREAKDOWN
                            </button>
                        </div>

                        {/* Technical + Projects stack */}
                        <div className="xl:col-span-2 flex flex-col gap-6">
                            <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-[#ee8c2b]/10 text-[#ee8c2b] flex items-center justify-center">
                                        <Code2 className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black">Technical</p>
                                        <p className="text-[10px] font-bold text-[#9a734c] dark:text-gray-400">
                                            Score: {DEMO.technical.scoreLabel}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 flex items-center justify-center">
                                    <div className="w-16 h-16 rounded-full bg-[#ee8c2b]/10 border border-[#ee8c2b]/20 flex items-center justify-center text-[#ee8c2b]">
                                        <Layers className="w-7 h-7" />
                                    </div>
                                </div>

                                <p className="mt-4 text-[10px] text-center font-extrabold tracking-widest text-blue-700 dark:text-blue-300">
                                    {DEMO.technical.highlight}
                                </p>
                            </div>

                            <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 flex items-center justify-center">
                                        <Briefcase className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-black">Projects</p>
                                        <p className="text-[10px] font-bold text-[#9a734c] dark:text-gray-400">
                                            Score: {DEMO.projects.scoreLabel}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span className="px-2 py-1 rounded-full text-[10px] font-black tracking-widest bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300">
                                        {DEMO.projects.badges[0]}
                                    </span>
                                    <span className="px-2 py-1 rounded-full text-[10px] font-black tracking-widest bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300">
                                        {DEMO.projects.badges[1]}
                                    </span>
                                    <span className="px-2 py-1 rounded-full text-[10px] font-black tracking-widest bg-[#ee8c2b]/10 text-[#ee8c2b]">
                                        {DEMO.projects.badges[2]}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Score trend */}
                    <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
                        <div className="flex items-start justify-between">
                            <h2 className="text-sm font-black">Score Trend</h2>
                            <div className="flex items-center gap-2 text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">
                                <span className="inline-flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-[#ee8c2b]" />
                                    {DEMO.trend.label}
                                </span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <TrendChart points={DEMO.trend.points} months={DEMO.trend.months} />
                        </div>
                    </div>

                    {/* Mentor feedback */}
                    <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                            <div className="md:col-span-3">
                                <p className="text-4xl font-black leading-none">{DEMO.mentor.score}</p>
                                <p className="text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400 mt-1">
                                    MENTOR SCORE
                                </p>
                                <div className="flex items-center gap-1 mt-3 text-[#ee8c2b]">
                                    {Array.from({ length: 5 }).map((_, idx) => (
                                        <Star
                                            key={idx}
                                            className="w-4 h-4"
                                            fill={idx < 4 ? 'currentColor' : 'none'}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="md:col-span-9 space-y-6">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#ee8c2b]/15 border border-[#ee8c2b]/20 shrink-0" />
                                    <div>
                                        <p className="text-sm font-black">{DEMO.mentor.name}</p>
                                        <p className="text-[11px] text-[#9a734c] dark:text-gray-400">{DEMO.mentor.title}</p>
                                        <p className="text-xs text-[#1b140d]/70 dark:text-gray-300 mt-2 leading-relaxed">
                                            “{DEMO.mentor.feedback}”
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-[#ee8c2b]/10 border border-[#ee8c2b]/20 shrink-0" />
                                    <div>
                                        <p className="text-sm font-black">{DEMO.mentor.secondName}</p>
                                        <p className="text-[11px] text-[#9a734c] dark:text-gray-400">{DEMO.mentor.secondTitle}</p>
                                        <p className="text-xs text-[#1b140d]/70 dark:text-gray-300 mt-2 leading-relaxed">
                                            “{DEMO.mentor.secondFeedback}”
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Score Sudharein */}
                <div className="xl:col-span-3">
                    <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-dashed border-[#ee8c2b]/40 dark:border-[#ee8c2b]/30">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-[#ee8c2b]/10 text-[#ee8c2b] flex items-center justify-center">
                                <Flame className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-sm font-black text-[#ee8c2b]">{DEMO.scoreSudharein.title}</h2>
                                <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-1">
                                    {DEMO.scoreSudharein.subtitle}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-4">
                            {DEMO.scoreSudharein.tips.map((tip) => (
                                <div
                                    key={tip.title}
                                    className="rounded-2xl bg-[#fcfaf8] dark:bg-white/5 border border-[#e5e3df] dark:border-gray-800 p-4"
                                >
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-black">{tip.title}</p>
                                        <span className="text-[10px] font-extrabold tracking-widest text-[#ee8c2b] bg-[#ee8c2b]/10 px-2 py-1 rounded-full">
                                            {tip.points}
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-[#1b140d]/70 dark:text-gray-300 mt-2 leading-relaxed">
                                        {tip.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setIsQuizActive(true)
                                router.push('/dashboard/student/quiz')
                            }}
                            className="w-full mt-6 bg-[#ee8c2b] text-white py-3 rounded-2xl font-black tracking-widest text-[11px] shadow-lg shadow-[#ee8c2b]/25 hover:opacity-90 transition-all flex items-center justify-center gap-2"
                        >
                            <ClipboardCheck className="w-4 h-4" />
                            BOOST NOW
                            <ChevronRight className="w-4 h-4" />
                        </button>

                        <button
                            type="button"
                            onClick={() => toast.success('Demo: Dispatch prepared')}
                            className="w-full mt-3 text-xs font-bold text-[#9a734c] dark:text-gray-400 hover:text-[#ee8c2b] transition-colors inline-flex items-center justify-center gap-2"
                        >
                            Create career dispatch
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
