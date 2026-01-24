import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search } from 'lucide-react'

export function InviteCodeInput({ inviteCode, setInviteCode, isSearching, onSearch }) {
  return (
    <Card className='border-border bg-card'>
      <CardHeader>
        <CardTitle className='text-foreground'>초대 코드 입력</CardTitle>
        <CardDescription>팀장에게 받은 초대 코드를 입력하세요.</CardDescription>
      </CardHeader>
      <CardContent className='space-y-4'>
        <div className='flex gap-2'>
          <div className='relative flex-1'>
            <Input
              placeholder='예: EAGLE2026'
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
              className='pr-10 uppercase'
              maxLength={12}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && inviteCode && !isSearching) {
                  onSearch()
                }
              }}
            />
          </div>
          <Button
            onClick={onSearch}
            disabled={!inviteCode || isSearching}
            className='bg-primary text-primary-foreground hover:bg-primary/90'
          >
            {isSearching ? (
              '검색 중...'
            ) : (
              <>
                <Search className='mr-2 h-4 w-4' />
                검색
              </>
            )}
          </Button>
        </div>

        <p className='text-xs text-muted-foreground'>
          테스트용 코드: EAGLE2026 (LoL), SOCCER2026 (축구), FUTSAL2026 (풋살), BASKET2026 (농구)
        </p>
      </CardContent>
    </Card>
  )
}
