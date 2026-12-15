import { useState } from 'react'

const platforms = [
  ['iPhone', '用 Safari 打开清单，等首次加载完成。', '点「分享」，选择「添加到主屏幕」。', '点「添加」，以后从主屏幕打开 ROSTER。'],
  ['Android', '用 Chrome 打开清单，等首次加载完成。', '打开浏览器菜单，选择「安装应用」或「添加到主屏幕」。', '确认安装，从桌面图标进入清单。'],
  ['电脑', '用 Chrome 或 Edge 打开清单。', '点击地址栏中的安装图标，确认安装。', '从应用列表打开。也可以直接收藏 /app。'],
]

const questions = [
  ['可以在手机和电脑之间同步吗？', '清单保存在当前浏览器的本地数据库里，无需账号，也没有云同步。不同设备、浏览器和独立安装的应用可能各自保存一份清单。建议先选定常用的打开方式，再开始记录。'],
  ['换设备前，怎样备份清单？', '打开清单右上角的 [≡] 菜单，选择「导出数据」，保存包含全部列表的 JSON 文件。在新设备上选择「导入数据」并确认。导入会覆盖目标设备上的全部清单，请先导出那里的数据留底。'],
  ['清理浏览器后，待办还在吗？', '清除站点数据可能移除所有待办。请定期导出备份，把文件放在浏览器之外的安全位置。卸载应用或重装系统前，也建议先导出。'],
  ['如何调整任务和列表的顺序？', '在清单中长按任务，或用鼠标右键点击，进入操作模式后拖动排序。进行中、待办和已完成仍会分组显示。有多张清单时，在菜单里打开「列表排序」，用上下箭头调整后保存。'],
]

export function LandingGuide() {
  const [device, setDevice] = useState(0)
  return (
    <>
      <section id="offline" className="grid items-center gap-10 border-b border-ink/30 py-16 md:grid-cols-2 md:gap-[8%] md:py-24">
        <div className="md:order-last">
          <p className="text-sm text-ink/65">[ 02 ] OFFLINE MODE</p>
          <h2 className="mt-5 text-3xl font-medium tracking-tight lg:text-4xl">没有信号，也能记。</h2>
          <p className="mt-6 max-w-[27em] leading-8 text-ink/75">首次联网打开清单并完成缓存后，在地铁里或飞机上也能添加、修改和勾选任务。安装到设备，下次点一下图标就能打开清单。</p>
          <div className="mt-7 flex gap-2 text-sm">
            {platforms.map(([label], i) => (
              <button key={label} onClick={() => setDevice(i)} aria-pressed={device === i}
                className="cursor-pointer px-3 py-2 hover:bg-ink/10 aria-pressed:bg-ink aria-pressed:text-bg aria-pressed:hover:bg-ink">{label}</button>
            ))}
          </div>
          <ol aria-live="polite" className="mt-5 space-y-3 text-sm leading-6">
            {platforms[device].slice(1).map((step, i) => (
              <li key={step} className="flex gap-4"><span className="text-ink/60">0{i + 1}</span>{step}</li>
            ))}
          </ol>
        </div>
        <svg aria-hidden="true" viewBox="0 0 160 110" fill="currentColor" shapeRendering="crispEdges" className="mx-auto w-4/5 max-w-[410px]">
          <defs>
            <pattern id="desk" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h1v1H0z" /></pattern>
            <g id="list">
              <path d="M0 0h34v3H0zM0 8h5v5H0zM9 9h23v2H9zM0 18h5v5H0zM9 19h17v2H9zM0 28h5v5H0zM9 29h21v2H9zM0 38h5v5H0zM9 39h13v2H9z"/>
              <path className="fill-bg" d="M1 9h3v3H1zM1 19h3v3H1zM1 29h3v3H1z"/>
            </g>
          </defs>
          <path fill="url(#desk)" d="M15 91h130v5h10v5H5v-5h10z"/>
          <g className="motion-safe:transition-opacity" opacity={device === 2 ? 1 : .36}>
            <path d="M11 17h124v65H80v8h11v5H55v-5h11v-8H11z"/>
            <path className="fill-bg" d="M15 21h116v54H15z"/>
            <use href="#list" x="21" y="27"/><use href="#list" x="63" y="27"/>
            <path d="M58 26h1v44h-1zM100 26h1v44h-1z"/>
          </g>
          <g className="motion-safe:transition-transform" transform={device === 2 ? 'translate(15 13) scale(.85)' : undefined}>
            <path d="M109 14h38v3h3v78h-3v3h-38v-3h-3V17h3z"/>
            <path className="fill-bg" d="M109 18h38v72h-38zM124 93h8v2h-8z"/>
            <path d={device === 0 ? 'M121 18h14v3h-14z' : 'M127 19h2v2h-2z'}/>
            <use href="#list" transform="translate(114 30) scale(.84)"/>
            <path d="M114 82h8v2h-8zM117 79h2v8h-2zM125 82h11v2h-11z"/>
          </g>
        </svg>
      </section>
      <section id="faq" className="grid gap-8 border-b border-ink/30 py-16 md:grid-cols-[38%_1fr] md:py-24">
        <div>
          <p className="text-sm text-ink/65">[ 03 ] FAQ</p>
          <h2 className="mt-5 text-3xl font-medium lg:text-4xl">常见问题</h2>
        </div>
        <div>
          {questions.map(([title, answer]) => (
            <details key={title} className="group border-b border-ink/20 last:border-0">
              <summary className="flex cursor-pointer list-none justify-between gap-4 py-5 font-medium hover:underline [&::-webkit-details-marker]:hidden">
                {title}<span aria-hidden="true" className="shrink-0 group-open:hidden">[+]</span><span aria-hidden="true" className="hidden shrink-0 group-open:inline">[−]</span>
              </summary>
              <p className="pb-6 text-sm leading-7 text-ink/75">{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
