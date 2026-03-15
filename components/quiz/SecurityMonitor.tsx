"use client"

import { useEffect, useMemo, useRef, useState } from 'react'
import { Camera, Mic, Shield, AlertTriangle } from 'lucide-react'
import { toast } from 'react-hot-toast'

type MediaState = 'inactive' | 'active' | 'blocked'

type SecurityMonitorProps = {
    showPreview?: boolean
}

export function SecurityMonitor({ showPreview = true }: SecurityMonitorProps) {
    const videoRef = useRef<HTMLVideoElement | null>(null)

    const [cameraState, setCameraState] = useState<MediaState>('inactive')
    const [micState, setMicState] = useState<MediaState>('inactive')

    const [cameraStream, setCameraStream] = useState<MediaStream | null>(null)
    const [micStream, setMicStream] = useState<MediaStream | null>(null)

    const monitoringText = useMemo(() => {
        if (cameraState === 'blocked' || micState === 'blocked') return 'ATTENTION'
        if (cameraState === 'active' || micState === 'active') return 'MONITORING ACTIVE'
        return 'READY'
    }, [cameraState, micState])

    useEffect(() => {
        if (!videoRef.current) return
        videoRef.current.srcObject = cameraStream
    }, [cameraStream])

    useEffect(() => {
        return () => {
            cameraStream?.getTracks().forEach((t) => t.stop())
            micStream?.getTracks().forEach((t) => t.stop())
        }
    }, [cameraStream, micStream])

    const requestCamera = async () => {
        try {
            if (!navigator?.mediaDevices?.getUserMedia) {
                toast.error('Camera not supported in this browser')
                setCameraState('blocked')
                return
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
            setCameraStream(stream)
            setCameraState('active')
        } catch {
            setCameraState('blocked')
            toast.error('Camera access denied')
        }
    }

    const requestMic = async () => {
        try {
            if (!navigator?.mediaDevices?.getUserMedia) {
                toast.error('Microphone not supported in this browser')
                setMicState('blocked')
                return
            }
            const stream = await navigator.mediaDevices.getUserMedia({ video: false, audio: true })
            setMicStream(stream)
            setMicState('active')
        } catch {
            setMicState('blocked')
            toast.error('Microphone access denied')
        }
    }

    const statusPill = (state: MediaState) => {
        if (state === 'active') {
            return 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-100 dark:border-green-900/40'
        }
        if (state === 'blocked') {
            return 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border-red-100 dark:border-red-900/40'
        }
        return 'bg-[#e5e3df]/60 dark:bg-white/10 text-[#9a734c] dark:text-gray-400 border-[#e5e3df] dark:border-gray-800'
    }

    return (
        <div className="bg-white dark:bg-[#221910] rounded-[1.5rem] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04),0_4px_10px_rgba(0,0,0,0.02)] border border-white/40 dark:border-gray-800">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-sm font-black text-[#1b140d] dark:text-white">Security Monitoring</h2>
                    <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-1">
                        Demo-only proctoring indicators for camera, audio, and behavior.
                    </p>
                </div>

                <div className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[10px] font-extrabold tracking-widest border border-[#ee8c2b]/20 bg-[#ee8c2b]/10 text-[#ee8c2b]">
                    <Shield className="w-3.5 h-3.5" />
                    {monitoringText}
                </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-4">
                    <div className="rounded-2xl bg-[#fcfaf8] dark:bg-white/5 border border-[#e5e3df] dark:border-gray-800 p-4">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[#ee8c2b]/10 text-[#ee8c2b] flex items-center justify-center">
                                    <Camera className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-black">Camera Monitoring</p>
                                    <p className="text-xs text-[#9a734c] dark:text-gray-400">Request webcam access</p>
                                </div>
                            </div>

                            <span
                                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-extrabold tracking-widest ${statusPill(cameraState)}`}
                            >
                                {cameraState === 'active' ? 'ACTIVE' : cameraState === 'blocked' ? 'BLOCKED' : 'INACTIVE'}
                            </span>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                            <button
                                type="button"
                                onClick={requestCamera}
                                className="inline-flex items-center justify-center gap-2 bg-[#1b140d] text-white px-4 py-2.5 rounded-2xl text-xs font-bold hover:bg-black transition-all dark:bg-white dark:text-[#1b140d] dark:hover:bg-gray-200"
                            >
                                Enable Camera
                            </button>
                            {cameraState === 'blocked' && (
                                <div className="inline-flex items-center gap-2 text-xs text-red-700 dark:text-red-300">
                                    <AlertTriangle className="w-4 h-4" />
                                    Permission needed
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl bg-[#fcfaf8] dark:bg-white/5 border border-[#e5e3df] dark:border-gray-800 p-4">
                        <div className="flex items-start justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[#ee8c2b]/10 text-[#ee8c2b] flex items-center justify-center">
                                    <Mic className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-black">Audio Monitoring</p>
                                    <p className="text-xs text-[#9a734c] dark:text-gray-400">Request microphone access</p>
                                </div>
                            </div>

                            <span
                                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[10px] font-extrabold tracking-widest ${statusPill(micState)}`}
                            >
                                {micState === 'active' ? 'ACTIVE' : micState === 'blocked' ? 'BLOCKED' : 'INACTIVE'}
                            </span>
                        </div>

                        <div className="mt-4 flex items-center gap-3">
                            <button
                                type="button"
                                onClick={requestMic}
                                className="inline-flex items-center justify-center gap-2 bg-[#1b140d] text-white px-4 py-2.5 rounded-2xl text-xs font-bold hover:bg-black transition-all dark:bg-white dark:text-[#1b140d] dark:hover:bg-gray-200"
                            >
                                Enable Microphone
                            </button>
                            {micState === 'blocked' && (
                                <div className="inline-flex items-center gap-2 text-xs text-red-700 dark:text-red-300">
                                    <AlertTriangle className="w-4 h-4" />
                                    Permission needed
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="rounded-2xl bg-[#fcfaf8] dark:bg-white/5 border border-[#e5e3df] dark:border-gray-800 p-4">
                        <div className="flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[#ee8c2b]/10 text-[#ee8c2b] flex items-center justify-center">
                                    <Shield className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-sm font-black">Behavior Detection</p>
                                    <p className="text-xs text-[#9a734c] dark:text-gray-400">Demo status indicator</p>
                                </div>
                            </div>

                            <span className="inline-flex items-center gap-2 rounded-full border border-green-100 dark:border-green-900/40 bg-green-50 dark:bg-green-900/20 px-3 py-1 text-[10px] font-extrabold tracking-widest text-green-700 dark:text-green-300">
                                <span className="w-2 h-2 rounded-full bg-green-500" />
                                ENABLED
                            </span>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-5">
                    <div className="rounded-2xl bg-[#fcfaf8] dark:bg-white/5 border border-[#e5e3df] dark:border-gray-800 p-4">
                        <p className="text-[10px] font-extrabold tracking-widest text-[#9a734c] dark:text-gray-400">
                            WEBCAM PREVIEW
                        </p>

                        <div className="mt-3 relative rounded-2xl overflow-hidden bg-[#e5e3df]/60 dark:bg-white/10 border border-[#e5e3df] dark:border-gray-800 aspect-video flex items-center justify-center">
                            {showPreview && cameraStream ? (
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    className="w-full h-full object-cover"
                                />
                            ) : null}

                            {!cameraStream ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                                    <p className="text-sm font-black text-[#1b140d] dark:text-white">Preview not started</p>
                                    <p className="text-xs text-[#9a734c] dark:text-gray-400 mt-1">
                                        Click “Enable Camera” to display preview.
                                    </p>
                                </div>
                            ) : null}
                        </div>

                        <p className="text-[11px] text-[#9a734c] dark:text-gray-400 mt-3">
                            This preview is for demo UI only. Streams stop on page exit.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
