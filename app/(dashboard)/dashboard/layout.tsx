'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { TopNav } from '@/components/dashboard/top-nav'
import { Sidebar } from '@/components/dashboard/sidebar'
import { useAuth } from '@/hooks/useAuth'

const DEMO_DASHBOARD_ROUTES = new Set([
    '/dashboard/student',
    '/dashboard/student/profile',
    '/dashboard/student/career-dispatch',
    '/dashboard/student/quiz',
    '/dashboard/student/resume',
    '/dashboard/corporate',
    '/dashboard/college',
    '/dashboard/admin',
])

function normalizePathname(pathname: string) {
    if (!pathname) return pathname
    if (pathname.length > 1 && pathname.endsWith('/')) return pathname.slice(0, -1)
    return pathname
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const { isAuthenticated, isLoading } = useAuth()
    const router = useRouter()
    const pathname = usePathname()
    const isDemoRoute = DEMO_DASHBOARD_ROUTES.has(normalizePathname(pathname || ''))
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
    const [isDesktop, setIsDesktop] = useState(false)

    // Auth guard: redirect unauthenticated users to login
    useEffect(() => {
        if (!isDemoRoute && !isLoading && !isAuthenticated) {
            router.replace(`/auth/login?redirect=${encodeURIComponent(pathname)}`)
        }
    }, [isAuthenticated, isLoading, router, pathname, isDemoRoute])

    useEffect(() => {
        if (typeof window === 'undefined') return
        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 1024)
        }
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const sidebarWidth = isDesktop ? (isSidebarCollapsed ? 72 : 270) : 0

    // Show nothing while checking auth or if not authenticated (during redirect)
    // Demo routes bypass this to keep the current UI usable without backend auth.
    if (!isDemoRoute && (isLoading || !isAuthenticated)) {
        return (
            <div className="min-h-screen bg-[#E3DED1] dark:bg-[#1b140d] flex items-center justify-center">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-[#ee8c2b] border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-[#9a734c] font-medium">Checking authentication...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-[#E3DED1] dark:bg-[#1b140d] font-sans overflow-hidden">
            {/* Fixed sidebar occupying full viewport height on the left */}
            <Sidebar isCollapsed={isSidebarCollapsed} setIsCollapsed={setIsSidebarCollapsed} />

            {/* Fixed top navigation, aligned to start after sidebar */}
            <TopNav isSidebarCollapsed={isSidebarCollapsed} />

            {/* Scrollable content area, padded so it starts below nav and to the right of sidebar */}
            <main
                className="pt-16 lg:pt-20"
                style={{ paddingLeft: sidebarWidth }}
            >
                <div className="px-3 py-4 md:px-5 md:py-5 lg:px-6 lg:py-6 max-w-[1440px] mx-auto w-full">
                    {children}
                </div>
            </main>
        </div>
    )
}
