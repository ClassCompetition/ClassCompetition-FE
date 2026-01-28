import { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function ResultInputModal({ isOpen, onClose, match, onSubmit, isSubmitting }) {
  const [scoreA, setScoreA] = useState('')
  const [scoreB, setScoreB] = useState('')

  useEffect(() => {
    if (match) {
      setScoreA(match.teamAScore ?? '')
      setScoreB(match.teamBScore ?? '')
    }
  }, [match])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (scoreA === '' || scoreB === '') return

    const sA = parseInt(scoreA)
    const sB = parseInt(scoreB)

    // Determine winner based on score
    let winnerId = null
    if (sA > sB) winnerId = match.teamAId
    else if (sB > sA) winnerId = match.teamBId

    // If draw, handle according to rules? For now just send null or error?
    // Backend might allow draw. But assuming tournament checks winner.
    // If draw in tournament -> usually overtime?
    // For now simple logic.

    onSubmit({
      teamAScore: sA,
      teamBScore: sB,
      winnerTeamId: winnerId,
      status: 'DONE',
    })
  }

  if (!match) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className='sm:max-w-[425px]'>
        <DialogHeader>
          <DialogTitle>경기 결과 입력</DialogTitle>
          <DialogDescription>
            {match.teamAName} vs {match.teamBName} 경기의 스코어를 입력하세요.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className='grid gap-6 py-4'>
          <div className='grid grid-cols-2 gap-8 items-center justify-center text-center'>
            <div className='space-y-2'>
              <Label htmlFor='scoreA' className='text-base font-semibold'>
                {match.teamAName}
              </Label>
              <Input
                id='scoreA'
                type='number'
                min='0'
                value={scoreA}
                onChange={(e) => setScoreA(e.target.value)}
                className='text-center text-lg h-12'
                placeholder='0'
              />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='scoreB' className='text-base font-semibold'>
                {match.teamBName}
              </Label>
              <Input
                id='scoreB'
                type='number'
                min='0'
                value={scoreB}
                onChange={(e) => setScoreB(e.target.value)}
                className='text-center text-lg h-12'
                placeholder='0'
              />
            </div>
          </div>
          <DialogFooter>
            <Button type='button' variant='outline' onClick={onClose}>
              취소
            </Button>
            <Button type='submit' disabled={isSubmitting}>
              {isSubmitting ? '저장 중...' : '결과 저장'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
