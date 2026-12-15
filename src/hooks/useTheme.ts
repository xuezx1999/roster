import { useState } from 'react'

export function useTheme() {
  // 主题：初始值由 main.tsx 渲染前设置的 data-theme 决定
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  )
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('roster-theme', next)
    } catch {
      // ignore
    }
    // 同步浏览器地址栏/状态栏主题色
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next === 'dark' ? '#1A1A1A' : '#EFEFEF')
  }
  return { theme, toggleTheme }
}
