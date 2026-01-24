import { Card, CardContent } from '@/components/ui/card'

export function StatsCard({ title, value, icon: Icon, change }) {
  return (
    <Card className='border-border bg-card'>
      <CardContent className='pt-6'>
        <div className='flex items-center justify-between'>
          <div>
            <p className='text-sm text-muted-foreground'>{title}</p>
            <p className='mt-1 text-2xl font-bold text-foreground'>{value}</p>
            <p className='mt-1 text-xs text-muted-foreground'>{change}</p>
          </div>
          <div className='flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10'>
            <Icon className='h-6 w-6 text-primary' />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
