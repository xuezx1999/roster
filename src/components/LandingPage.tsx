import { TaskDemo } from './TaskDemo'
import { LandingGuide } from './LandingGuide'
import { HelpPage } from './HelpPage'
import { TerminalArt } from './TerminalArt'
import { Bracket } from './Bracket'
import { useTheme } from '../hooks/useTheme'
import { version } from '../../package.json'

const features = [
  ['多列表管理', '工作、生活各列一张清单，左右滑动切换。', 'M1 2h14v2H3v9H1zM5 6h14v2H7v9H5zM9 10h14v12H9zM11 12v8h10v-8z'],
  ['本地存储', '无需注册，数据只保存在你的浏览器里。', 'M2 2h17v2h2v2h1v16H2zM5 4v6h13V4h-3v4h-3V4zM6 14v6h12v-6z'],
  ['离线可用', '添加到主屏幕，断网也能随时记录。', 'M8 3h8v2h4v2h3v3h-3V9h-2V7H6v2H4v1H1V7h3V5h4zM8 10h8v2h3v3h-3v-2H8v2H5v-3h3zM10 17h4v4h-4z'],
]

function Wordmark() {
  return (
    <h1 aria-label="ROSTER" className="w-full max-w-[488px]">
      <svg viewBox="0 0 47 9" aria-hidden="true" fill="currentColor" fillRule="evenodd">
        <defs><path id="letter-r" d="M0 0h6v1h1v4H5v1h1v1h1v2H5V8H4V7H3V6H2v3H0zM2 2v2h3V2z" /></defs>
        <use href="#letter-r" />
        <path d="M9 0h5v1h1v7h-1v1H9V8H8V1h1zM10 2v5h3V2zM17 0h6v2h-5v1h4v1h1v4h-1v1h-6V7h5V5h-4V4h-1V1h1zM24 0h7v2h-2.5v7h-2V2H24zM32 0h7v2h-5v1.5h4v2h-4V7h5v2h-7z" />
        <use href="#letter-r" x="40" />
      </svg>
    </h1>
  )
}

export function LandingPage() {
  const { theme, toggleTheme } = useTheme()
  if (location.pathname === '/help') {
    return <div className="h-dvh"><HelpPage onBack={() => location.replace('/')} /></div>
  }

  return (
    <div className="mx-auto flex min-h-svh max-w-[1240px] flex-col pl-[max(6%,env(safe-area-inset-left))] pr-[max(6%,env(safe-area-inset-right))] pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] xl:px-12">
      <header className="flex items-center justify-between border-b border-ink/30 py-5 md:py-7">
        <div className="text-xl font-medium tracking-tight"><Bracket>●</Bracket> ROSTER</div>
        <nav className="flex items-center gap-5 text-sm md:gap-8">
          <a href="/help" className="hidden hover:underline sm:inline">使用说明</a>
          <a href="https://github.com/xuezx1999/roster" target="_blank" rel="noreferrer" className="hover:underline">GitHub ↗</a>
          <button type="button" onClick={toggleTheme} className="cursor-pointer hover:text-mute"
            aria-label={theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'}>
            <Bracket><span className="text-lg">◐</span></Bracket>
          </button>
        </nav>
      </header>
      <main className="flex flex-col">
        <section className="grid items-center gap-8 py-10 md:grid-cols-2 md:gap-[6%] md:py-[clamp(56px,8vh,108px)]">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Wordmark />
            <p className="mt-6 text-[clamp(17px,1.65vw,24px)] tracking-wide md:mt-8">一款极简的个人待办清单。</p>
            <div className="mt-8 flex items-center gap-7 md:mt-11 md:gap-10">
              <a href="/app" className="flex items-center gap-6 bg-ink px-6 py-3.5 font-medium text-bg hover:bg-ink/80">开始使用 <span aria-hidden="true">→</span></a>
              <a href="#demo" className="text-sm hover:underline">[ 试一试 ↓ ]</a>
            </div>
          </div>
          <TerminalArt />
        </section>
        <section aria-label="产品特性" className="grid gap-7 border-y border-ink/30 py-8 md:grid-cols-3 md:gap-0 md:py-11">
          {features.map(([title, description, path], index) => (
            <a key={title} href={'#' + ['demo', 'faq', 'offline'][index]} className="group md:border-l md:border-ink/20 md:px-[12%] md:first:border-0 md:first:pl-0 md:last:pr-0">
              <h2 className="flex items-center gap-3 text-lg font-medium">
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd"><path d={path} /></svg>
                {title}<span aria-hidden="true" className="ml-auto text-sm motion-safe:transition-transform group-hover:translate-y-1">↓</span>
              </h2>
              <p className="mt-3 text-sm leading-6 text-ink/75">{description}</p>
            </a>
          ))}
        </section>
        <TaskDemo />
        <LandingGuide />
        <section className="flex flex-wrap items-center justify-between gap-8 border-b border-ink/30 py-16 md:py-20">
          <h2 className="text-3xl font-medium lg:text-4xl">写下第一条待办。</h2>
          <div className="flex items-center gap-6">
            <a href="/app" className="bg-ink px-6 py-3.5 text-bg hover:bg-ink/80">打开清单 →</a>
            <a href="/help" className="text-sm hover:underline">[ 使用说明 ]</a>
          </div>
        </section>
      </main>
      <footer className="flex justify-between py-6 text-xs text-ink/65">
        <span>© {new Date().getFullYear()} ROSTER</span><span>v{version}</span>
      </footer>
    </div>
  )
}
