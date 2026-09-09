export interface Task {
  id: string
  content: string
  completed: boolean
  inProgress: boolean
  order: number
  createdAt: number
  updatedAt: number
  completedAt?: number
}

export interface TodoList {
  id: string
  title: string
  tasks: Task[]
  // 创建时间戳：列表顺序兜底依据（IndexedDB getAll 按主键 UUID 排序，不持久化则刷新后列表乱序）
  createdAt?: number
  // 持久化列表顺序（用户可通过「列表排序」面板手动调整）：sortLists 的首选排序键，缺失时回退 createdAt
  order?: number
}

export interface RosterExport {
  app: string
  version: number
  exportedAt: number
  activeListId: string
  lists: TodoList[]
}
