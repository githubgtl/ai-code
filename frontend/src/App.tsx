
import BasicLayout from './layouts/BasicLayout'
import Home from './pages/Home'

export default function App() {
    return (
        <BasicLayout>
            <div style={{ padding: 24, width: '100%', marginTop: '-25%' }}>
                <Home />
            </div>
        </BasicLayout>
    )
}
