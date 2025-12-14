
import aiClient from "./aiClient";
import { PORT } from "./config";

type App = { id: number; appName: string; initPrompt?: string };
type Chat = { id: number; appId: number; userId: number; message: string; messageType: 'user' | 'ai'; createTime: string };

let apps: App[] = [{ id: 1, appName: '示例应用', initPrompt: '你好，我是天隆应用助手' }];
let chats: Chat[] = [
    { id: 1, appId: 1, userId: 1, message: '欢迎使用示例聊天', messageType: 'ai', createTime: new Date().toISOString() }
];
let chatIdCounter = chats.length + 1;
function jsonResponse(body: any, status = 200) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type'
        }
    });
}

async function handleApi(req: Request) {
    const agent = aiClient.getAgent();
    const url = new URL(req.url);
    const path = url.pathname.replace(/\/api/, '') || '/';

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' } });
    }

    if (path === '/' && req.method === 'GET') {
        return jsonResponse({ service: '', status: 'ok' });
    }

    if (path === '/health' && req.method === 'GET') {
        return jsonResponse({ status: 'ok' });
    }

    if (path === '/apps' && req.method === 'GET') {
        return jsonResponse(apps);
    }

    if (path === '/apps' && req.method === 'POST') {
        const bodyText = await req.text();
        const payload = bodyText ? JSON.parse(bodyText) : {};
        const newApp: App = { id: apps.length + 1, appName: payload.appName ?? '未命名应用', initPrompt: payload.initPrompt };
        apps.push(newApp);
        return jsonResponse(newApp, 201);
    }

    if (path === '/chat/history' && req.method === 'GET') {
        const appId = Number(url.searchParams.get('appId') ?? '0');
        const limit = Number(url.searchParams.get('limit') ?? '50');
        const list = chats.filter(c => (appId ? c.appId === appId : true)).slice(-limit);
        return jsonResponse(list);
    }

    if (path === '/chat' && req.method === 'POST') {
        const bodyText = await req.text();
        const payload = bodyText ? JSON.parse(bodyText) : {};
        const message = String(payload.message ?? '');
        const appId = Number(payload.appId ?? 1);
        const userId = Number(payload.userId ?? 1);

        const userChat: Chat = { id: chatIdCounter++, appId, userId, message, messageType: 'user', createTime: new Date().toISOString() };
        chats.push(userChat);

        const aiText = await agent.invoke({
            messages: [{ role: 'user', content: bodyText }]
        });
        const aiChat: Chat = { id: chatIdCounter++, appId, userId: 0, message: aiText, messageType: 'ai', createTime: new Date().toISOString() };
        chats.push(aiChat);
        console.log('AI reply generated:', aiText, aiChat);
        return jsonResponse({ reply: aiText, chat: aiChat });
    }

    return jsonResponse({ error: 'not_found' }, 404);
}

Bun.serve({
    port: PORT,
    async fetch(req: Request) {
        try {
            const url = new URL(req.url);
            if (url.pathname.startsWith('/api')) {
                return await handleApi(req);
            }

            // 默认简单欢迎页面
            return new Response(`<html><body><h1>bun-react-ai-code bun backend</h1><p>API 路径: <a href=\"/api\">/api</a></p></body></html>`, {
                headers: { 'Content-Type': 'text/html; charset=utf-8' }
            });
        } catch (err) {
            console.error('Error handling request:', err);
            return jsonResponse({ error: String(err) }, 500);
        }
    }
});

console.log(`Bun server running at http://localhost:${PORT} (context /api)`);
