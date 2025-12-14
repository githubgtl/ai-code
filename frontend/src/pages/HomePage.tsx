import React, { useEffect, useState } from 'react'
import { getApps } from '../api'
import AppCard from '../components/AppCard'
import { Row, Col, Button, Input } from 'antd'

export default function HomePage() {
    const [apps, setApps] = useState<any[]>([])
    const [prompt, setPrompt] = useState('')
    const [creating, setCreating] = useState(false)

    useEffect(() => {
        getApps().then(setApps).catch(() => setApps([]))
    }, [])

    // Mouse tracking for gradient effect
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            const x = (e.clientX / window.innerWidth) * 100
            const y = (e.clientY / window.innerHeight) * 100
            const homePageEl = document.getElementById('homePage')
            if (homePageEl) {
                homePageEl.style.setProperty('--mouse-x', `${x}%`)
                homePageEl.style.setProperty('--mouse-y', `${y}%`)
            }
        }
        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    const createApp = async () => {
        if (!prompt.trim()) return
        setCreating(true)
        // TODO: 调用后端创建应用接口
        setCreating(false)
    }

    const setQuickPrompt = (text: string) => {
        setPrompt(text)
    }

    return (
        <div id="homePage">
            <div className="container">
                {/* Hero Section */}
                <div className="hero-section">
                    <h1 className="hero-title">AI 应用生成平台</h1>
                    <p className="hero-description">一句话轻松创建网站应用</p>
                </div>

                {/* Input Section */}
                <div className="input-section">
                    <Input.TextArea
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="帮我创建个人博客网站"
                        rows={4}
                        maxLength={1000}
                        className="prompt-input"
                    />
                    <div className="input-actions">
                        <Button type="primary" size="large" loading={creating} onClick={createApp}>
                            创建应用
                        </Button>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="quick-actions">
                    <Button type="default" onClick={() => setQuickPrompt('创建一个现代化的个人博客网站')}>
                        个人博客网站
                    </Button>
                    <Button type="default" onClick={() => setQuickPrompt('设计一个专业的企业官网')}>
                        企业官网
                    </Button>
                    <Button type="default" onClick={() => setQuickPrompt('构建一个功能完整的在线商城')}>
                        在线商城
                    </Button>
                    <Button type="default" onClick={() => setQuickPrompt('制作一个精美的作品展示网站')}>
                        作品展示网站
                    </Button>
                </div>

                {/* My Apps Section */}
                <div className="section">
                    <h2 className="section-title">我的作品</h2>
                    <Row gutter={[24, 24]} className="app-grid">
                        {apps.map((app) => (
                            <Col key={app.id} xs={24} sm={12} md={8} lg={6}>
                                <AppCard app={app} />
                            </Col>
                        ))}
                    </Row>
                </div>

                {/* Featured Apps Section */}
                <div className="section">
                    <h2 className="section-title">精选案例</h2>
                    <Row gutter={[24, 24]} className="featured-grid">
                        {apps.slice(0, 4).map((app) => (
                            <Col key={app.id} xs={24} sm={12} md={8} lg={6}>
                                <AppCard app={app} featured />
                            </Col>
                        ))}
                    </Row>
                </div>
            </div>
        </div>
    )
}
