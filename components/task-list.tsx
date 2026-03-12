'use client'

import { useState } from 'react'
import { Task } from '@/types/task'
import { TaskCard } from './task-card'
import { TaskForm } from './task-form'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Plus, SlidersHorizontal } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface TaskListProps {
  initialTasks: Task[]
}

type SortOption = 'created_desc' | 'created_asc' | 'due_date_asc' | 'due_date_desc' | 'priority_desc'

export function TaskList({ initialTasks }: TaskListProps) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<string>('all')
  const [sortBy, setSortBy] = useState<SortOption>('created_desc')

  const handleEdit = (task: Task) => {
    setSelectedTask(task)
    setIsFormOpen(true)
  }

  const handleAddNew = () => {
    setSelectedTask(null)
    setIsFormOpen(true)
  }

  // Filter tasks based on the active tab
  const filteredTasks = initialTasks.filter((task) => {
    if (activeTab === 'all') return true
    return task.status === activeTab
  })

  // Sort tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case 'created_desc':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      case 'created_asc':
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
      case 'due_date_asc':
        if (!a.due_date) return 1
        if (!b.due_date) return -1
        return new Date(a.due_date).getTime() - new Date(b.due_date).getTime()
      case 'due_date_desc':
        if (!a.due_date) return 1
        if (!b.due_date) return -1
        return new Date(b.due_date).getTime() - new Date(a.due_date).getTime()
      case 'priority_desc': {
        const priorityScore: Record<string, number> = { high: 3, medium: 2, low: 1 }
        return priorityScore[b.priority] - priorityScore[a.priority]
      }
      default:
        return 0
    }
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Your Tasks</h2>
          <p className="text-muted-foreground">Manage your daily tasks and priorities.</p>
        </div>
        <Button onClick={handleAddNew} className="w-full sm:w-auto">
          <Plus className="mr-2 h-4 w-4" /> Add Task
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full sm:w-auto text-sm w-full overflow-x-auto">
          <TabsList className="w-full sm:w-auto p-1 h-12">
            <TabsTrigger className="py-2" value="all">All Tasks</TabsTrigger>
            <TabsTrigger className="py-2" value="todo">Todo</TabsTrigger>
            <TabsTrigger className="py-2" value="in_progress">In Progress</TabsTrigger>
            <TabsTrigger className="py-2" value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="created_desc">Newest First</SelectItem>
              <SelectItem value="created_asc">Oldest First</SelectItem>
              <SelectItem value="due_date_asc">Due Date (Earliest)</SelectItem>
              <SelectItem value="due_date_desc">Due Date (Latest)</SelectItem>
              <SelectItem value="priority_desc">Priority (High to Low)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-6">
        {sortedTasks.length > 0 ? (
          sortedTasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={handleEdit} />
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-muted-foreground bg-muted/20 border border-dashed rounded-lg">
            <p className="mb-2">No tasks found in this category.</p>
            <Button variant="link" onClick={handleAddNew}>Create your first task</Button>
          </div>
        )}
      </div>

      <TaskForm
        task={selectedTask}
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSuccess={() => {
          // Parent Server Component uses Next.js revalidatePath which refetches initialTasks
          // The form updates are handled automatically by the server roundtrip
          // since the actions trigger revalidatePath('/dashboard')
        }}
      />
    </div>
  )
}
