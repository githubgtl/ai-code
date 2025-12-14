import React from 'react'
import { Card, Avatar, Button, Space } from 'antd'

export interface AppCardProps {
    app: { id?: number; appName?: string; cover?: string; user?: { userAvatar?: string; userName?: string }; deployKey?: string }
    featured?: boolean
}

export default function AppCard({ app, featured = false }: AppCardProps) {
    return (
        <Card
            className={`app-card ${featured ? 'app-card--featured' : ''}`}
            cover={app.cover ? <img src={app.cover} alt={app.appName} /> : <div className="app-placeholder">🤖</div>}
            hoverable
            bodyStyle={{ padding: 16 }}
        >
            <div className="app-info">
                <div className="app-info-left">
                    <Avatar src={app.user?.userAvatar} size={40} />
                </div>
                <div className="app-info-right">
                    <h3 className="app-title">{app.appName || '未命名应用'}</h3>
                    <p className="app-author">{app.user?.userName || (featured ? '官方' : '未知用户')}</p>
                </div>
            </div>
            <div style={{ marginTop: 12 }} className="overlay-buttons">
                <Space>
                    <Button type="primary">查看对话</Button>
                    {app.deployKey && <Button>查看作品</Button>}
                </Space>
            </div>
        </Card>
    )
}
