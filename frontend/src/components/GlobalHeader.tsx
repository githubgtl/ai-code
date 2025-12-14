
import { Layout, Menu, Avatar, Button, Space } from 'antd'
import { HomeOutlined, UserOutlined } from '@ant-design/icons'

const { Header } = Layout

export default function GlobalHeader() {
    return (
        <Header className="header">
            <div className="header-row">
                <div className="header-left">
                    <a href="/">
                        <div className="header-left-inner">
                            <div className="logo">🧩</div>
                            <h1 className="site-title">龚天隆的灵感小平台</h1>
                        </div>
                    </a>
                </div>

                <div className="header-right">
                    <Space>
                        <Button type="primary" href="/user/login">登录</Button>
                        <Avatar />
                    </Space>
                </div>
            </div>
        </Header>
    )
}
