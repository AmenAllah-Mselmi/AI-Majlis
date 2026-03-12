'use client'

import { useState } from 'react'
import { Task, TaskInput, TaskPriority, TaskStatus } from '@/types/task'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CalendarIcon, Edit2, CheckCircle2, Circle, Trash2, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { deleteTask, updateTask } from '@/app/actions/tasks'
import { toast } from 'sonner'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const priorityColors = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  }

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this task?')) {
      setIsDeleting(true)
      const result = await deleteTask(task.id)
      if (result.error) {
        toast.error(result.error)
        setIsDeleting(false)
      } else {
        toast.success('Task deleted')
      }
    }
  }

  const toggleComplete = async () => {
    setIsUpdating(true)
    const newStatus: TaskStatus = task.status === 'completed' ? 'todo' : 'completed'
    const result = await updateTask(task.id, { status: newStatus })
    if (result.error) {
      toast.error(result.error)
    } else {
      toast.success(newStatus === 'completed' ? 'Task completed' : 'Task marked as todo')
    }
    setIsUpdating(false)
  }

  return (
    <Card className={`transition-all ${task.status === 'completed' ? 'opacity-60 grayscale-[0.5]' : ''}`}>
      <CardHeader className="pb-2 flex flex-row items-start justify-between space-y-0">
        <div className="flex gap-2 items-start max-w-[80%]">
          <button 
            onClick={toggleComplete}
            disabled={isUpdating}
            className="mt-1 text-muted-foreground hover:text-primary transition-colors disabled:opacity-50"
          >
            {task.status === 'completed' ? (
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            ) : task.status === 'in_progress' ? (
              <Clock className="h-5 w-5 text-blue-500" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>
          <CardTitle className={`text-lg leading-tight ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
            {task.title}
          </CardTitle>
        </div>
        <div className="flex flex-col gap-1 items-end">
          <Badge variant="outline" className={priorityColors[task.priority]}>
            {task.priority}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        {task.description && (
          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {task.description}
          </p>
        )}
        {task.due_date && (
          <div className="flex items-center text-xs text-muted-foreground">
            <CalendarIcon className="mr-1 h-3 w-3" />
            {format(new Date(task.due_date), 'MMM d, yyyy')}
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-2 flex justify-end gap-2 border-t mt-4">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={() => onEdit(task)}
          disabled={isDeleting || isUpdating}
        >
          <Edit2 className="h-4 w-4 mr-1" />
          Edit
        </Button>
        <Button 
          variant="destructive" 
          size="sm"
          onClick={handleDelete}
          disabled={isDeleting || isUpdating}
        >
          <Trash2 className="h-4 w-4 mr-1" />
          {isDeleting ? '...' : 'Delete'}
        </Button>
      </CardFooter>
    </Card>
  )
}
