import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, CalendarIcon, CheckCircle2, Circle, Clock } from 'lucide-react'
import { format } from 'date-fns'

export const dynamic = 'force-dynamic'

export default async function TaskDetailsPage({ params }: { params: { id: string } }) {
  const supabase = createClient()
  
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: task, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('id', params.id)
    .eq('user_id', user.id)
    .single()

  if (error || !task) {
    return (
      <div className="container mx-auto px-4 py-16 max-w-2xl text-center">
        <h2 className="text-2xl font-bold mb-4">Task not found</h2>
        <p className="text-muted-foreground mb-8">The task you are looking for does not exist or you don&apos;t have access to it.</p>
        <Link href="/dashboard">
          <Button>Return to Dashboard</Button>
        </Link>
      </div>
    )
  }

  const priorityColors = {
    low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-6">
        <Link href="/dashboard">
          <Button variant="ghost" size="sm" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      <Card className="shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b">
          <div className="flex items-center gap-4">
            {task.status === 'completed' ? (
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            ) : task.status === 'in_progress' ? (
              <Clock className="h-8 w-8 text-blue-500" />
            ) : (
              <Circle className="h-8 w-8 text-muted-foreground" />
            )}
            <div>
              <CardTitle className="text-2xl">{task.title}</CardTitle>
              <CardDescription className="uppercase font-medium tracking-wider mt-1 text-xs">
                {task.status.replace('_', ' ')}
              </CardDescription>
            </div>
          </div>
          <Badge className={priorityColors[task.priority as keyof typeof priorityColors]}>
            {task.priority} Priority
          </Badge>
        </CardHeader>
        
        <CardContent className="pt-6 space-y-6">
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground mb-2">Description</h3>
            <div className="bg-muted/30 p-4 rounded-md whitespace-pre-wrap min-h-[100px]">
              {task.description || <span className="text-muted-foreground italic">No description provided.</span>}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <h3 className="font-semibold text-sm text-muted-foreground">Due Date</h3>
              <div className="flex items-center font-medium">
                <CalendarIcon className="mr-2 h-4 w-4 text-muted-foreground" />
                {task.due_date ? format(new Date(task.due_date), 'MMMM d, yyyy') : 'No due date'}
              </div>
            </div>
            <div className="space-y-1">
              <h3 className="font-semibold text-sm text-muted-foreground">Created At</h3>
              <div className="flex items-center text-sm">
                {format(new Date(task.created_at), 'MMMM d, yyyy h:mm a')}
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/20 border-t pt-6">
          <p className="text-xs text-muted-foreground">
            Task ID: <span className="font-mono">{task.id}</span>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
