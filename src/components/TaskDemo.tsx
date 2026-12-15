import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { sortTasks } from '../hooks/useTodos'
import type { Task } from '../types'
import { Bracket } from './Bracket'

function pending(content: string, id: string): Task {
  return { id, content, order: 0, createdAt: 0, updatedAt: 0, inProgress: false, completed: false }
}

function sampleTasks(...items: string[]): Task[] {
  return items.map((content, order) => ({
    ...pending(content, String(order)), order,
    inProgress: order === 0, completed: order === items.length - 1,
  }))
}

const samples = {
  工作: sampleTasks('整理访谈笔记', '发出周五的会议邀请', '确认首页文案', '回复设计反馈'),
  生活: sampleTasks('给阳台的薄荷浇水', '取回冲洗好的胶卷', '买咖啡豆和牛奶', '预约洗牙'),
  旅行: sampleTasks('选一条徒步路线', '下载离线地图', '给相机充电', '订好往返车票'),
}

function DemoRow({ task, toggle }: { task: Task; toggle: (complete: boolean) => void }) {
  const timer = useRef<number | undefined>(undefined)
  const reduced = useReducedMotion()
  useEffect(() => () => clearTimeout(timer.current), [])
  function click() {
    if (timer.current !== undefined) {
      clearTimeout(timer.current)
      timer.current = undefined
      toggle(true)
    } else {
      timer.current = window.setTimeout(() => {
        timer.current = undefined
        toggle(false)
      }, 300)
    }
  }
  const status = task.completed ? '已完成' : task.inProgress ? '进行中' : '待办'
  return (
    <motion.li layout={reduced ? false : 'position'} transition={{ duration: 0.23 }}>
      <button className="flex w-full cursor-pointer touch-manipulation items-baseline gap-2 py-3 text-left hover:bg-ink/5"
        aria-label={task.content + '，' + status} onClick={click}>
        <Bracket>{task.completed ? '●' : task.inProgress ? '○' : ' '}</Bracket>
        <span className={`min-w-0 wrap-anywhere ${task.completed ? 'text-ink/55 line-through' : ''}`}>{task.content}</span>
      </button>
    </motion.li>
  )
}

export function TaskDemo() {
  const [lists, setLists] = useState(samples)
  const [name, setName] = useState<keyof typeof samples>('工作')
  const tasks = lists[name]
  const done = tasks.filter(t => t.completed).length
  const nextId = useRef(0)
  const [reset, setReset] = useState(0)

  // sortTasks rewrites order in place. Keep the original samples intact for reset.
  function update(transform: (rows: Task[]) => Task[]) {
    setLists(prev => ({ ...prev, [name]: sortTasks(transform(prev[name].map(t => ({ ...t })))) }))
  }

  return (
    <section id="demo" className="grid items-center gap-10 border-b border-ink/30 py-16 md:grid-cols-2 md:gap-[8%] md:py-24">
      <div>
        <p className="text-sm text-ink/65">[ 01 ] INTERACTIVE DEMO</p>
        <h2 className="mt-5 text-3xl font-medium tracking-tight lg:text-4xl">今天先做哪一件？</h2>
        <p className="mt-6 max-w-[26em] leading-8 text-ink/75">切换工作、生活和旅行清单，试着加一条待办，再点点它左边的括号。</p>
        <ul className="mt-7 space-y-3 text-sm">
          <li><Bracket> </Bracket>回车添加，待办留在列表中间</li>
          <li><Bracket>○</Bracket>单击置顶，再点一次取消进行中</li>
          <li><Bracket>●</Bracket>双击完成并移到底部，再双击恢复</li>
        </ul>
      </div>
      <div>
        <div className="flex items-center gap-1 border-b border-ink pb-4">
          {(Object.keys(samples) as (keyof typeof samples)[]).map(key => (
            <button key={key} aria-pressed={key === name} onClick={() => setName(key)}
              className="cursor-pointer px-3 py-2 hover:bg-ink/10 aria-pressed:bg-ink aria-pressed:text-bg aria-pressed:hover:bg-ink">{key}</button>
          ))}
          <span aria-live="polite" className="ml-auto text-sm">{done} / {tasks.length}</span>
        </div>
        <div className="h-1 origin-left bg-ink motion-safe:transition-transform" style={{ transform: `scaleX(${done / tasks.length})` }} />
        <div key={name + reset}>
          <ul className="py-3">
            {tasks.map(task => (
              <DemoRow key={task.id} task={task} toggle={complete => update(rows => {
                const row = rows.find(t => t.id === task.id)!
                if (complete) {
                  row.completed = !row.completed
                  row.inProgress = false
                } else if (!row.completed) row.inProgress = !row.inProgress
                return rows
              })} />
            ))}
          </ul>
          <form className="flex items-center border-y border-ink/25" autoComplete="off" onSubmit={event => {
            event.preventDefault()
            const form = event.currentTarget
            const content = String(new FormData(form).get('task')).trim()
            if (!content) return
            const id = 'new-' + nextId.current++
            update(rows => [...rows, pending(content, id)])
            form.reset()
          }}>
            <Bracket>+</Bracket>
            <input name="task" aria-label="新增示例待办" maxLength={80} spellCheck={false}
              className="min-w-0 flex-1 bg-transparent py-4 focus:outline-none focus:border-b" placeholder="写一条待办…" />
            <button className="cursor-pointer py-3 hover:underline">添加 ↵</button>
          </form>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-ink/70">
          <span>仅供体验，刷新后清空</span>
          <button className="cursor-pointer py-2 hover:underline" onClick={() => {
            setLists(samples)
            setReset(i => i + 1)
          }}>[ 重置示例 ]</button>
        </div>
      </div>
    </section>
  )
}
