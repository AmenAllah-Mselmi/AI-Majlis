import { createClient } from '@/lib/supabase/server'
import { TaskList } from '@/components/task-list'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
  const supabase = createClient()
  
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: tasks, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching tasks payload:', JSON.stringify(error, null, 2))
    console.error('Error fetching tasks details:', error.message, error.details, error.hint)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <TaskList initialTasks={tasks || []} />
    </div>
  )
}
