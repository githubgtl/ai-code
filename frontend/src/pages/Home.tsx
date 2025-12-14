import React, { useEffect, useState } from 'react'
import { getHealth, getApps, postChat, getChatHistory } from '../api'
import AppCard from '../components/AppCard'
import { Input, Button, Row, Col, Avatar } from 'antd'

type Message = { id: number; message: string; messageType: 'user' | 'ai'; createTime?: string }

export default function Home() {
    const [health, setHealth] = useState<any>(null)
    const [apps, setApps] = useState<any[]>([])
    const [message, setMessage] = useState('')
    const [messages, setMessages] = useState<Message[]>([])
    const [activeAppId, setActiveAppId] = useState<number | null>(1)
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        getHealth().then(setHealth).catch(() => setHealth(null))
        getApps().then(setApps).catch(() => setApps([]))
    }, [])

    useEffect(() => {
        // load recent chat history for default app
        if (activeAppId) {
            getChatHistory(activeAppId, 100).then((list) => {
                // backend returns array of chats
                const mapped = (list || []).map((c: any) => ({ id: c.id, message: c.message, messageType: c.messageType, createTime: c.createTime }))
                setMessages(mapped)
            }).catch(() => setMessages([]))
        }
    }, [activeAppId])

    async function send() {
        if (!message.trim()) return
        setLoading(true)
        const userMsg: Message = { id: Date.now(), message: message.trim(), messageType: 'user', createTime: new Date().toISOString() }
        setMessages((s) => [...s, userMsg])
        setMessage('')

        try {
            const r = await postChat({ message: userMsg.message, appId: activeAppId ?? 1 })
            console.log('AI reply:', r)
            const aiMsg: Message = { id: Date.now() + 1, message: r.reply ?? JSON.stringify(r), messageType: 'ai', createTime: new Date().toISOString() }
            setMessages((s) => [...s, aiMsg])
        } catch (err) {
            const errMsg: Message = { id: Date.now() + 2, message: '发送失败，请重试', messageType: 'ai', createTime: new Date().toISOString() }
            setMessages((s) => [...s, errMsg])
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="chat-container">
            <h1 className='chat-hear-text'>所思即所得</h1>
            <h2 className='chat-hear-text'>让 AI 帮你生成网站应用</h2>
            <div className="chat-input" style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <Input.TextArea value={message}
                    autoSize={{ minRows: 4, maxRows: 6 }}
                    allowClear
                    onChange={e => setMessage(e.target.value)} placeholder="输入消息" onPressEnter={send} style={{
                        width: '70%'
                    }} />
                <Button type="primary" onClick={send} loading={loading}>发送</Button>
            </div>
        </div>
    )
}
