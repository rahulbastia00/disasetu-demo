"use client"

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { QuizHeader } from '@/components/quiz/QuizHeader'
import { SecurityMonitor } from '@/components/quiz/SecurityMonitor'
import { MCQQuestion, type MCQOption } from '@/components/quiz/MCQQuestion'
import { LongAnswerQuestion } from '@/components/quiz/LongAnswerQuestion'
import { QuizSubmitBar } from '@/components/quiz/QuizSubmitBar'
import { setIsQuizActive } from '@/lib/quiz'

type QuizQuestion =
    | {
          id: string
          type: 'mcq'
          prompt: string
          options: MCQOption[]
      }
    | {
          id: string
          type: 'long'
          prompt: string
      }

const DEMO_QUESTIONS: QuizQuestion[] = [
    {
        id: 'q1',
        type: 'mcq',
        prompt: 'Which architecture pattern is commonly used in scalable backend systems?',
        options: [
            { id: 'a', label: 'Monolithic' },
            { id: 'b', label: 'Microservices' },
            { id: 'c', label: 'Layered Architecture' },
            { id: 'd', label: 'Event Driven' },
        ],
    },
    {
        id: 'q2',
        type: 'long',
        prompt: 'Explain how you would design a scalable API gateway for a microservices architecture.',
    },
]

export default function QuizPage() {
    const router = useRouter()

    const [answers, setAnswers] = useState<Record<string, string>>({})
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        // If user lands directly on /quiz, still treat it as active.
        setIsQuizActive(true)
    }, [])

    const answeredCount = useMemo(() => {
        return DEMO_QUESTIONS.reduce((acc, q) => {
            const v = answers[q.id]
            if (!v) return acc
            if (q.type === 'long') return v.trim().length > 0 ? acc + 1 : acc
            return acc + 1
        }, 0)
    }, [answers])

    const onSubmit = async () => {
        try {
            setSubmitting(true)
            await new Promise((r) => setTimeout(r, 900))

            // Demo submission success
            toast.success('Quiz submitted successfully')

            setAnswers({})
            setIsQuizActive(false)

            router.replace('/dashboard/student/career-dispatch')
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <div className="w-full font-sans text-[#1b140d] dark:text-gray-100">
            <div className="flex flex-col gap-6">
                <QuizHeader title="Skill Verification Quiz" timerText="30:00" monitoringText="SECURE MODE" />

                <SecurityMonitor />

                <div className="grid grid-cols-1 gap-6">
                    {DEMO_QUESTIONS.map((q, idx) => {
                        if (q.type === 'mcq') {
                            return (
                                <MCQQuestion
                                    key={q.id}
                                    index={idx + 1}
                                    question={q.prompt}
                                    options={q.options}
                                    value={answers[q.id]}
                                    onChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                                />
                            )
                        }

                        return (
                            <LongAnswerQuestion
                                key={q.id}
                                index={idx + 1}
                                question={q.prompt}
                                value={answers[q.id]}
                                onChange={(v) => setAnswers((prev) => ({ ...prev, [q.id]: v }))}
                            />
                        )
                    })}
                </div>

                <QuizSubmitBar
                    answeredCount={answeredCount}
                    totalCount={DEMO_QUESTIONS.length}
                    submitting={submitting}
                    onSubmit={onSubmit}
                />
            </div>
        </div>
    )
}
