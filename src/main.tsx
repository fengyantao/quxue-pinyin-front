// 引入 React 核心库（必须）
import React from 'react'
// 引入 React DOM 用于挂载组件
import ReactDOM from 'react-dom/client'
// 引入根组件（适配你项目里的 App.tsx 路径）
import App from './app/App.tsx'

// 引入全局样式（按你的项目结构调整路径）
import './styles/index.css'
import './styles/tailwind.css'

// 找到 HTML 里的 root 容器，挂载 React 应用
const rootElement = document.getElementById('root')
// 安全校验：避免 root 容器不存在导致报错
if (!rootElement) {
    throw new Error('找不到 id 为 root 的 DOM 节点，请检查 index.html')
}

// 创建 React 根实例并渲染 App 组件
const root = ReactDOM.createRoot(rootElement)
root.render(
    // StrictMode 是 React 严格模式，帮助检测潜在问题
    <React.StrictMode>
        <App />
    </React.StrictMode>
)