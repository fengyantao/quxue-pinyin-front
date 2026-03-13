/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}", // 扫描所有 React/TS 文件
    ],
    theme: {
        extend: {},
    },
    plugins: [
        require('tw-animate-css'), // 注册动画插件
    ],
}