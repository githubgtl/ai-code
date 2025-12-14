import React, { useEffect, useState, useRef } from 'react'
import { getChatHistory, postChat } from '../api'
import { Input, Button, Avatar, Spin } from 'antd'
import { SendOutlined, CloudUploadOutlined, DownloadOutlined, InfoCircleOutlined } from '@ant-design/icons'

type Message = { id: number; message: string; messageType: 'user' | 'ai'; createTime?: string }

export default function AppChatPage() {
    const [messages, setMessages] = useState<Message[]>([])
    const [userInput, setUserInput] = useState('')
    const [isGenerating, setIsGenerating] = useState(false)
    const messagesContainer = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // 加载聊天历史
        getChatHistory(1, 100)
            .then((list) => {
                const mapped = (list || []).map((c: any) => ({ id: c.id, message: c.message, messageType: c.messageType, createTime: c.createTime }))
                setMessages(mapped)
            })
            .catch(() => setMessages([]))
    }, [])

    useEffect(() => {
        // 滚动到底部
        if (messagesContainer.current) {
            messagesContainer.current.scrollTop = messagesContainer.current.scrollHeight
        }
    }, [messages])

    const sendMessage = async () => {
        if (!userInput.trim()) return

        const userMsg: Message = { id: Date.now(), message: userInput.trim(), messageType: 'user', createTime: new Date().toISOString() }
        setMessages((s) => [...s, userMsg])
        setUserInput('')
        setIsGenerating(true)

        try {
            const r = await postChat({ message: userMsg.message, appId: 1 })
            const aiMsg: Message = { id: Date.now() + 1, message: r.reply ?? JSON.stringify(r), messageType: 'ai', createTime: new Date().toISOString() }
            setMessages((s) => [...s, aiMsg])
        } catch (err) {
            const errMsg: Message = { id: Date.now() + 2, message: '发送失败，请重试', messageType: 'ai', createTime: new Date().toISOString() }
            setMessages((s) => [...s, errMsg])
        } finally {
            setIsGenerating(false)
        }
    }

    return (
        <div id="appChatPage">
            {/* Header Bar */}
            <div className="header-bar">
                <div className="header-left">
                    <h1 className="app-name">网站生成器</h1>
                </div>
                <div className="header-right">
                    <Button type="default" icon={<InfoCircleOutlined />}>
                        应用详情
                    </Button>
                    <Button type="primary" ghost icon={<DownloadOutlined />}>
                        下载代码
                    </Button>
                    <Button type="primary" icon={<CloudUploadOutlined />}>
                        部署
                    </Button>
                </div>
            </div>

            {/* Main Content */}
            <div className="main-content">
                {/* Chat Section */}
                <div className="chat-section">
                    {/* Messages Container */}
                    <div className="messages-container" ref={messagesContainer}>
                        {messages.map((msg) => (
                            <div key={msg.id} className={`message-item message-${msg.messageType}`}>
                                {msg.messageType === 'ai' && (
                                    <div className="message-avatar">
                                        <Avatar src="/src/assets/aiAvatar.png" />
                                    </div>
                                )}
                                <div className="message-content">{msg.message}</div>
                                {msg.messageType === 'user' && (
                                    <div className="message-avatar">
                                        <Avatar style={{ background: '#1890ff' }}>U</Avatar>
                                    </div>
                                )}
                            </div>
                        ))}
                        {isGenerating && (
                            <div className="message-item message-ai">
                                <div className="message-avatar">
                                    <Avatar src="/src/assets/aiAvatar.png" />
                                </div>
                                <div className="message-content loading">
                                    <Spin size="small" />
                                    <span style={{ marginLeft: 8 }}>AI 正在思考...</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input Container */}
                    <div className="input-container">
                        <div className="input-wrapper">
                            <Input.TextArea
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                placeholder="输入你的需求..."
                                rows={4}
                                maxLength={1000}
                                onPressEnter={sendMessage}
                                disabled={isGenerating}
                            />
                            <div className="input-actions">
                                <Button type="primary" icon={<SendOutlined />} onClick={sendMessage} loading={isGenerating} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preview Section */}
                <div className="preview-section">
                    <div className="preview-header">
                        <h3>生成后的网页展示</h3>
                    </div>
                    <div className="preview-content">
                        <div className="preview-placeholder">
                            <div className="placeholder-icon">🌐</div>
                            <p>网站文件生成完成后将在这里展示</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
