import React from 'react'
import GlobalHeader from '../components/GlobalHeader'
import GlobalFooter from '../components/GlobalFooter'

export default function BasicLayout({ children }: { children?: React.ReactNode }) {
    return (
        <div className="basic-layout">
            <GlobalHeader />
            <main className="main-content">{children}</main>
            <GlobalFooter />
        </div>
    )
}
