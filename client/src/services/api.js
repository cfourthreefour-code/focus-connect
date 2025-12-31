/*
 * debugging notes for feature 6 (org map) - this took ages to figure out
 * 
 * problem 1: kept getting 401 from codespaces proxy even though server was fine
 * - curl localhost:5173 worked, so it was the tunnel not the server
 * - tried toggling port visibility, clearing cookies, restarting codespace - nothing worked
 * - fix: ran vite on a different port (npm run dev -- --port 5174)
 * 
 * problem 2: blank white screen after fixing the 401
 * - turns out i'd accidentally duplicated getOrgStructure and searchOrgStructure 
 *   when i came back from a break and lost my place
 * - duplicate declarations killed the whole vue app
 * - fix: removed the duplicates
 */

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

// wrapper for all API calls
async function fetchApi(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`

    try {
        const response = await fetch(url, {
            headers: { 'Content-Type': 'application/json', ...options.headers },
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

// news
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

// feedback
export function submitFeedback(data) {
    return fetchApi('/feedback', {
        method: 'POST',
        body: JSON.stringify(data)
    })
}

// policy / AI chat
export function askPolicyQuestion(question) {
    return fetchApi('/policy/ask', {
        method: 'POST',
        body: JSON.stringify({ question })
    })
}
export function getPolicyDocuments() {
    return fetchApi('/policy/documents')
}

// recognitions (old version, kept for compatibility)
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

// honours (renamed from recognitions)
export function getHonours() {
    return fetchApi('/honours')
}
export function createHonour(data) {
    return fetchApi('/honours', {
        method: 'POST',
        body: JSON.stringify(data)
    })
}


// wellbeing
export function getWellbeingResources() {
    return fetchApi('/wellbeing/resources')
}
export function getDailyTip() {
    return fetchApi('/wellbeing/tip')
}

// org structure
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

export function checkHealth() {
    return fetchApi('/health')
}

export { API_BASE }
