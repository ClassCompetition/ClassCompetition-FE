import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function RecentPredictionsCard({ predictions }) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='text-foreground'>최근 예측 기록</CardTitle>
        <CardDescription>나의 승부 예측 결과</CardDescription>
      </CardHeader>
      <CardContent>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead>
              <tr className='border-b border-border text-left text-sm text-muted-foreground'>
                <th className='pb-3 font-medium'>경기</th>
                <th className='pb-3 font-medium'>예측</th>
                <th className='pb-3 font-medium'>결과</th>
                <th className='pb-3 text-right font-medium'>포인트</th>
              </tr>
            </thead>
            <tbody className='text-sm'>
              {predictions.map((pred) => (
                <tr key={pred.id} className='border-b border-border/50'>
                  <td className='py-3 text-foreground'>{pred.match}</td>
                  <td className='py-3 text-foreground'>{pred.picked}</td>
                  <td className='py-3'>
                    <Badge
                      variant={pred.result === 'win' ? 'default' : 'destructive'}
                      className={pred.result === 'win' ? 'bg-primary/10 text-primary hover:bg-primary/20' : ''}
                    >
                      {pred.result === 'win' ? '적중' : '실패'}
                    </Badge>
                  </td>
                  <td className={`py-3 text-right font-medium ${pred.points > 0 ? 'text-primary' : 'text-destructive'}`}>
                    {pred.points > 0 ? '+' : ''}
                    {pred.points} P
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
