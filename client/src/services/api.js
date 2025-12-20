/*
 * I spent hours debugging Feature 6 (Org Map)
 * ========
 * PROBLEM 1: I encountered the "401 Error"
 * ----------------
 * After implementing the backend/frontend, I hit a persistent "HTTP 401 Unauthorised" 
 * error from the GitHub Codespaces proxy.
 * * What I identified: The server was healthy (logs showed "Connected"), and `curl localhost:5173` 
 * inside the terminal returned 200 OK. the issue was the external proxy tunnel getting "stuck."
 * ------
 * - It took many failed attempts toggling port visibility (public/private), clearing cookies, and even 
 * a full restart of the Codespace environment which still did not resolve the 401
 * - Solution: I bypassed the broken tunnel by forcing Vite to serve on a completely 
 * new port using the flag: `npm run dev -- --port 5174`
 * ----------
 * * PROBLEM 2: Blank white screen when I reload the page (Syntax)
 * ----------
 * Once the connection was fixed, the page loaded as a blank white screen
 * What caused it: A "Duplicate Declaration" error in this file (`api.js`). 
 * After a break I took from coding and continuing working on the project
 * I lost my place navigating. As a result I accidentally put the `getOrgStructure` 
 * and `searchOrgStructure` functions twice. 
 * This caused a fatal JavaScript error that prevented the  Vue app from mounting to the DOM.
 * Solution: Removed the duplicate function definitions to resolve the crash.
 * * Current Status: App is stable and running on Port 5174.
 * =======================
 */


const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// generic fetch wrapper with error handling
async function fetchApi(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`

    try {
        const response = await fetch(url, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        })

        const data = await response.json().catch(() => ({}))

        if (!response.ok) {
            const errorMessage = data.error || data.message || `API error: ${response.status}`
            throw new Error(errorMessage)
        }

        return data

    } catch (error) {
        if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
            throw new Error('Unable to connect to server. Please check your connection.')
        }
        throw error
    }
}

// ============================================
// News endpoints (Feature 1: Dashboard)
// ============================================

export function getNews(filters = {}) {
    const params = new URLSearchParams()
    if (filters.category) params.append('category', filters.category)
    if (filters.location) params.append('location', filters.location)
    if (filters.limit) params.append('limit', filters.limit)

    const query = params.toString()
    return fetchApi(`/news${query ? `?${query}` : ''}`)
}

export function getNewsById(id) {
    return fetchApi(`/news/${id}`)
}

// ============================================
// Feedback endpoints (Feature 2: Frontline Voice)
// ============================================

export function submitFeedback(data) {
    return fetchApi('/feedback', {
        method: 'POST',
        body: JSON.stringify(data)
    })
}

// ============================================
// Policy / AI endpoints (Feature 3: Knowledge Hub)
// ============================================

export function askPolicyQuestion(question) {
    return fetchApi('/policy/ask', {
        method: 'POST',
        body: JSON.stringify({ question })
    })
}

export function getPolicyDocuments() {
    return fetchApi('/policy/documents')
}

// ============================================
// Recognition endpoints (Feature 4: Values in Action)
// ============================================

export function getRecognitions(filters = {}) {
    const params = new URLSearchParams()
    if (filters.value) params.append('value', filters.value)
    if (filters.limit) params.append('limit', filters.limit)

    const query = params.toString()
    return fetchApi(`/recognitions${query ? `?${query}` : ''}`)
}

export function submitRecognition(data) {
    return fetchApi('/recognitions', {
        method: 'POST',
        body: JSON.stringify(data)
    })
}

// ============================================
// Honours endpoints (Feature 4 alt)
// ============================================

export function getHonours() {
    return fetchApi('/honours')
}

export function createHonour(data) {
    return fetchApi('/honours', {
        method: 'POST',
        body: JSON.stringify(data)
    })
}

// ============================================
// Wellbeing endpoints (Feature 5: Wellbeing Center)
// ============================================

export function getWellbeingResources() {
    return fetchApi('/wellbeing/resources')
}

export function getDailyTip() {
    return fetchApi('/wellbeing/tip')
}

// ============================================
// Org Structure endpoints (Feature 6: Org Map)
// ============================================

export function getOrgStructure() {
    return fetchApi('/org-structure')
}

export function searchOrgStructure(query, filters = {}) {
    const params = new URLSearchParams()
    params.append('q', query)
    if (filters.entity) params.append('entity', filters.entity)
    if (filters.location) params.append('location', filters.location)
    return fetchApi(`/org-structure/search?${params.toString()}`)
}

export function getDepartment(id) {
    return fetchApi(`/org-structure/department/${id}`)
}

export function getEmployee(id) {
    return fetchApi(`/org-structure/employee/${id}`)
}

// ============================================
// Health check
// ============================================

export function checkHealth() {
    return fetchApi('/health')
}

export { API_BASE }