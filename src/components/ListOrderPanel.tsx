import { useState } from 'react'
import { motion } from 'framer-motion'
import { play } from 'cuelume'
import { Bracket } from './Bracket'
import type { TodoList } from '../types'

interface ListOrderPanelProps {
  lists: TodoList[]
  /** 保存：按面板当前顺序提交全部列表 id（App 侧经 applyListOrder 重写 order 并落库） */
  onApply: (orderedIds: string[]) => void
  /** 取消/关闭（遮罩点击、取消按钮）：丢弃面板内未保存的调整 */
  onClose: () => void
}

/**
 * 列表排序面板（模态浮层，移动端全局菜单 / 桌面列菜单共用）：
 * 每行 `[n] 标题` + [↑][↓] 上下移，本地调整、[✓] 保存一次性提交、[✕]/遮罩点击取消。
 * 用按钮而非拖拽：避开三套手势定时器耦合与 suppressLayout 冲突，鼠标/触屏均可用。
 * 保存后 activeListId 不变，视图定位由 App 的索引漂移分支自动完成。
 */
export function ListOrderPanel({ lists, onApply, onClose }: ListOrderPanelProps) {
  const [ordered, setOrdered] = useState<TodoList[]>(lists)

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta
    if (target < 0 || target >= ordered.length) return
    const next = [...ordered]
    const [moved] = next.splice(index, 1)
    next.splice(target, 0, moved)
    setOrdered(next)
    play('tick', { volume: 0.5 })
  }

  const apply = () => {
    // 集合未变（长度一致且 id 集合相同）才提交，防止极端情况下提交过期快照
    if (ordered.length === lists.length && ordered.every((l) => lists.some((cur) => cur.id === l.id))) {
      onApply(ordered.map((l) => l.id))
    } else {
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ backgroundColor: 'color-mix(in srgb, var(--color-bg) 70%, transparent)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.15 }}
        className="bg-bg border border-ink/15 w-full max-w-[640px] mx-4 flex flex-col"
        style={{ maxHeight: 'calc(100svh - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 96px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-baseline justify-between px-4 pt-4 pb-2">
          <span className="font-mono text-[16px] leading-[1.6] text-ink select-none">
            <Bracket>⇅</Bracket> 列表排序
          </span>
        </div>
        <div className="overflow-y-auto px-4 pb-2">
          {ordered.map((list, i) => (
            <div key={list.id} className="flex items-baseline justify-between gap-4 py-0.5">
              <span className="font-mono text-[16px] leading-[1.6] text-ink truncate">
                <Bracket>{i + 1}</Bracket> {list.title}
              </span>
              <span className="flex items-baseline gap-3 shrink-0">
                <button
                  onClick={() => move(i, -1)}
                  disabled={i === 0}
                  className={`font-mono text-[16px] leading-[1.6] select-none ${i === 0 ? 'text-mute/40 cursor-default' : 'text-ink cursor-pointer'}`}
                >
                  <Bracket>↑</Bracket>
                </button>
                <button
                  onClick={() => move(i, 1)}
                  disabled={i === ordered.length - 1}
                  className={`font-mono text-[16px] leading-[1.6] select-none ${i === ordered.length - 1 ? 'text-mute/40 cursor-default' : 'text-ink cursor-pointer'}`}
                >
                  <Bracket>↓</Bracket>
                </button>
              </span>
            </div>
          ))}
        </div>
        <div className="flex items-baseline justify-end gap-6 px-4 pt-2 pb-4 border-t border-ink/15">
          <button
            onClick={onClose}
            className="font-mono text-[16px] leading-[1.6] text-mute cursor-pointer select-none"
          >
            <Bracket>✕</Bracket> 取消
          </button>
          <button
            onClick={apply}
            className="font-mono text-[16px] leading-[1.6] text-ink cursor-pointer select-none"
          >
            <Bracket>✓</Bracket> 保存
          </button>
        </div>
      </motion.div>
    </div>
  )
}
