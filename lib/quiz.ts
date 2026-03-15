export const QUIZ_ACTIVE_STORAGE_KEY = 'ds_quiz_active_v1'
export const QUIZ_STATE_EVENT = 'ds-quiz-state-changed'

export function getIsQuizActive(): boolean {
    if (typeof window === 'undefined') return false
    return window.localStorage.getItem(QUIZ_ACTIVE_STORAGE_KEY) === '1'
}

export function setIsQuizActive(active: boolean) {
    if (typeof window === 'undefined') return

    if (active) {
        window.localStorage.setItem(QUIZ_ACTIVE_STORAGE_KEY, '1')
    } else {
        window.localStorage.removeItem(QUIZ_ACTIVE_STORAGE_KEY)
    }

    window.dispatchEvent(new Event(QUIZ_STATE_EVENT))
}
