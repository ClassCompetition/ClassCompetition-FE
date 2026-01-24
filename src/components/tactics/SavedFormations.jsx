import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const savedFormations = [
  { name: '기본 포메이션', date: '2026.01.20', isActive: true },
  { name: '공격 중심', date: '2026.01.18', isActive: false },
  { name: '수비 강화', date: '2026.01.15', isActive: false },
]

export function SavedFormations() {
  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='text-foreground'>저장된 포메이션</CardTitle>
        <CardDescription>이전에 저장한 전술 구성을 불러옵니다</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
          {savedFormations.map((formation, index) => (
            <button
              key={index}
              className={`rounded-lg border p-4 text-left transition-all hover:border-primary/50 ${
                formation.isActive ? 'border-primary bg-primary/5' : 'border-border bg-muted/30'
              }`}
            >
              <div className='flex items-center justify-between'>
                <span className='font-medium text-foreground'>{formation.name}</span>
                {formation.isActive && (
                  <Badge className='bg-primary/10 text-primary hover:bg-primary/20'>현재</Badge>
                )}
              </div>
              <p className='mt-1 text-xs text-muted-foreground'>저장일: {formation.date}</p>
            </button>
          ))}
          <button className='flex items-center justify-center rounded-lg border border-dashed border-border p-4 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground'>
            + 새 포메이션
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
