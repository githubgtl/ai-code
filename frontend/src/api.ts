import axios from 'axios'

const client = axios.create({ baseURL: '/api' })

export async function getHealth() {
    const r = await client.get('/health')
    return r.data
}

export async function getApps() {
    const r = await client.get('/apps')
    return r.data
}

export async function postChat(payload: { message: string; appId?: number; userId?: number }) {
    const r = await client.post('/chat', payload)
    return r.data
}

export async function getChatHistory(appId?: number, limit = 50) {
    const params: any = { limit }
    if (appId) params.appId = appId
    const r = await client.get('/chat/history', { params })
    return r.data
}
