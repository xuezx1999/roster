import { describe, it, expect } from 'vitest'
import { parseRosterImport } from './utils'
import { sortTasks, normalizeTask, sortLists, normalizeListOrder } from './hooks/useTodos'
import { buildDemoList } from './db'
import type { Task, TodoList } from './types'

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: 't-' + Math.random().toString(36).slice(2, 8),
    content: 'task',
    completed: false,
    inProgress: false,
    order: 0,
    createdAt: 0,
    updatedAt: 0,
    ...overrides,
  }
}

describe('sortTasks', () => {
  it('按 进行中 → 待办 → 已完成 分组', () => {
    const done = makeTask({ completed: true })
    const pending = makeTask()
    const doing = makeTask({ inProgress: true })
    const sorted = sortTasks([done, pending, doing])
    expect(sorted.map((t) => t.id)).toEqual([doing.id, pending.id, done.id])
  })

  it('重写 order 字段为连续索引', () => {
    const sorted = sortTasks([makeTask(), makeTask(), makeTask({ completed: true })])
    sorted.forEach((t, i) => {
      expect(t.order).toBe(i)
    })
  })

  it('进行中且已完成 → 归入已完成（inProgress 不优先）', () => {
    const both = makeTask({ inProgress: true, completed: true })
    const pending = makeTask()
    const sorted = sortTasks([both, pending])
    expect(sorted.map((t) => t.id)).toEqual([pending.id, both.id])
  })
})

describe('normalizeTask', () => {
  it('将旧数据的 truthy 值收紧为布尔', () => {
    const raw = {
      ...makeTask(),
      completed: true as unknown,
      inProgress: 'yes' as unknown,
    }
    const normalized = normalizeTask(raw as Task)
    expect(normalized.completed).toBe(true) // true === true
    expect(normalized.inProgress).toBe(false) // 'yes' !== true，非严格 true 一律收紧为 false
  })

  it('保留 false / undefined 语义', () => {
    const raw = { ...makeTask(), completed: undefined as unknown, inProgress: 0 as unknown }
    const normalized = normalizeTask(raw as Task)
    expect(normalized.completed).toBe(false)
    expect(normalized.inProgress).toBe(false)
  })
})

describe('sortLists', () => {
  it('按 createdAt 升序排列（新列表在右侧末尾，刷新后不跳位）', () => {
    const old = { id: 'a', title: 'A', tasks: [], createdAt: 100 }
    const mid = { id: 'b', title: 'B', tasks: [], createdAt: 200 }
    const fresh = { id: 'c', title: 'C', tasks: [], createdAt: 300 }
    const sorted = sortLists([fresh, old, mid])
    expect(sorted.map((l) => l.id)).toEqual(['a', 'b', 'c'])
  })

  it('缺 createdAt 的旧数据视为 0 排最前，稳定保留相对顺序', () => {
    const noTs1 = { id: 'x', title: 'X', tasks: [] }
    const noTs2 = { id: 'y', title: 'Y', tasks: [] }
    const withTs = { id: 'z', title: 'Z', tasks: [], createdAt: 1 }
    const sorted = sortLists([withTs, noTs1, noTs2])
    expect(sorted.map((l) => l.id)).toEqual(['x', 'y', 'z'])
  })

  it('order 优先于 createdAt（手动排序覆盖创建顺序）', () => {
    const a = { id: 'a', title: 'A', tasks: [], createdAt: 100, order: 2 }
    const b = { id: 'b', title: 'B', tasks: [], createdAt: 200, order: 0 }
    const c = { id: 'c', title: 'C', tasks: [], createdAt: 300, order: 1 }
    const sorted = sortLists([a, b, c])
    expect(sorted.map((l) => l.id)).toEqual(['b', 'c', 'a'])
  })

  it('缺 order 的旧数据排所有有序列表之后，再按 createdAt 兜底', () => {
    const ordered = { id: 'a', title: 'A', tasks: [], createdAt: 999, order: 0 }
    const noOrderOld = { id: 'x', title: 'X', tasks: [], createdAt: 100 }
    const noOrderNew = { id: 'y', title: 'Y', tasks: [], createdAt: 200 }
    const sorted = sortLists([noOrderNew, noOrderOld, ordered])
    expect(sorted.map((l) => l.id)).toEqual(['a', 'x', 'y'])
  })

  it('order 相同时按 createdAt 升序稳定兜底', () => {
    const a = { id: 'a', title: 'A', tasks: [], createdAt: 200, order: 1 }
    const b = { id: 'b', title: 'B', tasks: [], createdAt: 100, order: 1 }
    const sorted = sortLists([a, b])
    expect(sorted.map((l) => l.id)).toEqual(['b', 'a'])
  })
})

describe('normalizeListOrder', () => {
  it('排序后赋连续 order（加载/导入归一化，旧数据零迁移）', () => {
    const fresh = { id: 'c', title: 'C', tasks: [], createdAt: 300 }
    const old = { id: 'a', title: 'A', tasks: [], createdAt: 100 }
    const mid = { id: 'b', title: 'B', tasks: [], createdAt: 200 }
    const normalized = normalizeListOrder([fresh, old, mid])
    expect(normalized.map((l) => l.order)).toEqual([0, 1, 2])
  })

  it('不改变已归一化列表的顺序，仅重写 order', () => {
    const a = { id: 'a', title: 'A', tasks: [], createdAt: 100, order: 0 }
    const b = { id: 'b', title: 'B', tasks: [], createdAt: 200, order: 1 }
    const normalized = normalizeListOrder([a, b])
    expect(normalized.map((l) => l.id)).toEqual(['a', 'b'])
    expect(normalized.map((l) => l.order)).toEqual([0, 1])
  })

  it('order 有空洞时（删除列表产生间隙）压缩为连续值', () => {
    const a = { id: 'a', title: 'A', tasks: [], createdAt: 100, order: 0 }
    const c = { id: 'c', title: 'C', tasks: [], createdAt: 300, order: 2 }
    const normalized = normalizeListOrder([c, a])
    expect(normalized.map((l) => l.id)).toEqual(['a', 'c'])
    expect(normalized.map((l) => l.order)).toEqual([0, 1])
  })
})

describe('buildDemoList', () => {
  it('返回 9 条引导任务：1 进行中、7 待办、1 已完成', () => {
    const demo = buildDemoList()
    expect(demo.title).toBe('ROSTER（单击此处修改标题）')
    expect(demo.tasks).toHaveLength(9)
    expect(demo.tasks.filter((t) => t.inProgress && !t.completed)).toHaveLength(1)
    expect(demo.tasks.filter((t) => t.completed)).toHaveLength(1)
    expect(demo.tasks.filter((t) => !t.inProgress && !t.completed)).toHaveLength(7)
  })

  it('进行中置顶、已完成沉底、order 连续、id 唯一', () => {
    const demo = buildDemoList()
    const sorted = sortTasks(demo.tasks)
    expect(sorted[0].inProgress).toBe(true)
    expect(sorted[sorted.length - 1].completed).toBe(true)
    sorted.forEach((t, i) => {
      expect(t.order).toBe(i)
    })
    expect(new Set(demo.tasks.map((t) => t.id)).size).toBe(demo.tasks.length)
  })
})

describe('parseRosterImport', () => {
  const list: TodoList = { id: 'l1', title: 'ROSTER', tasks: [] }
  const exportData = {
    app: 'ROSTER',
    version: 2,
    exportedAt: 1760000000000,
    activeListId: 'l1',
    lists: [list],
  }

  it('解析合法 v2 导出', () => {
    const parsed = parseRosterImport(JSON.stringify(exportData))
    expect(parsed).not.toBeNull()
    expect(parsed?.lists).toHaveLength(1)
    expect(parsed?.activeListId).toBe('l1')
  })

  it('兼容 v1 旧格式（title + tasks 包装为单列表）', () => {
    const v1 = { title: '旧列表', tasks: [{ ...makeTask() }] }
    const parsed = parseRosterImport(JSON.stringify(v1))
    expect(parsed).not.toBeNull()
    expect(parsed?.lists).toHaveLength(1)
    expect(parsed?.lists[0].title).toBe('旧列表')
    expect(parsed?.lists[0].tasks).toHaveLength(1)
  })

  it('拒绝非法 JSON / 非 ROSTER / 结构不符', () => {
    expect(parseRosterImport('not json')).toBeNull()
    expect(parseRosterImport(JSON.stringify({ app: 'OTHER', lists: [] }))).toBeNull()
    expect(parseRosterImport(JSON.stringify({ app: 'ROSTER', lists: 'nope' }))).toBeNull()
    expect(parseRosterImport(JSON.stringify({ app: 'ROSTER' }))).toBeNull()
  })

  it('拒绝列表结构残缺的 v2（tasks 缺失/非数组/元素非对象）', () => {
    expect(parseRosterImport(JSON.stringify({ app: 'ROSTER', lists: [{ id: 'l1', title: 'X' }] }))).toBeNull()
    expect(
      parseRosterImport(JSON.stringify({ app: 'ROSTER', lists: [{ id: 'l1', title: 'X', tasks: 'no' }] }))
    ).toBeNull()
    expect(parseRosterImport(JSON.stringify({ app: 'ROSTER', lists: ['not-an-object'] }))).toBeNull()
  })

  it('接受结构完整的 v2（含空 tasks）', () => {
    const parsed = parseRosterImport(JSON.stringify({ app: 'ROSTER', lists: [{ id: 'l1', title: 'X', tasks: [] }] }))
    expect(parsed).not.toBeNull()
    expect(parsed?.lists[0].tasks).toEqual([])
  })

  it('拒绝列表 id 重复的 v2（落库会互相覆盖，state 与 DB 失同步）', () => {
    const dup = {
      app: 'ROSTER',
      lists: [
        { id: 'l1', title: 'A', tasks: [] },
        { id: 'l1', title: 'B', tasks: [] },
      ],
    }
    expect(parseRosterImport(JSON.stringify(dup))).toBeNull()
  })

  it('拒绝列表内任务 id 重复的 v2', () => {
    const dup = {
      app: 'ROSTER',
      lists: [{ id: 'l1', title: 'X', tasks: [{ id: 't1' }, { id: 't1' }] }],
    }
    expect(parseRosterImport(JSON.stringify(dup))).toBeNull()
  })

  it('拒绝任务缺 id 的 v2', () => {
    const noId = { app: 'ROSTER', lists: [{ id: 'l1', title: 'X', tasks: [{ content: 'no-id' }] }] }
    expect(parseRosterImport(JSON.stringify(noId))).toBeNull()
  })
})
