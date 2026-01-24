import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Trophy } from 'lucide-react'

export default function Login() {
  const navigate = useNavigate()

  const handleSocialLogin = (provider) => {
    console.log(`Social login with ${provider}`)
    navigate('/dashboard')
  }

  return (
    <div className='flex min-h-screen flex-col items-center justify-center bg-background px-4'>
      <div className='absolute inset-0 overflow-hidden'>
        <div className='absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl' />
        <div className='absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/5 blur-3xl' />
      </div>

      <div className='relative w-full max-w-md'>
        <Link to='/' className='mb-8 flex items-center justify-center gap-2'>
          <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-primary'>
            <Trophy className='h-6 w-6 text-primary-foreground' />
          </div>
          <span className='text-2xl font-bold text-foreground'>Team MatchUp</span>
        </Link>

        <Card className='border-border bg-card/80 backdrop-blur-sm'>
          <CardHeader className='text-center'>
            <CardTitle className='text-2xl text-foreground'>시작하기</CardTitle>
            <CardDescription>소셜 계정으로 간편하게 로그인하세요</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <Button
              variant='outline'
              className='w-full justify-center gap-3 border-border bg-[#FEE500] text-[#191919] hover:bg-[#FEE500]/90'
              onClick={() => handleSocialLogin('kakao')}
            >
              <svg className='h-5 w-5' viewBox='0 0 24 24' fill='currentColor'>
                <path d='M12 3c5.799 0 10.5 3.664 10.5 8.185 0 4.52-4.701 8.184-10.5 8.184a13.5 13.5 0 0 1-1.727-.11l-4.408 2.883c-.501.265-.678.236-.472-.413l.892-3.678c-2.88-1.46-4.785-3.99-4.785-6.866C1.5 6.665 6.201 3 12 3z' />
              </svg>
              카카오로 계속하기
            </Button>

            <Button
              variant='outline'
              className='w-full justify-center gap-3 border-border bg-white text-[#1F1F1F] hover:bg-white/90'
              onClick={() => handleSocialLogin('google')}
            >
              <svg className='h-5 w-5' viewBox='0 0 24 24'>
                <path
                  fill='#4285F4'
                  d='M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z'
                />
                <path
                  fill='#34A853'
                  d='M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z'
                />
                <path
                  fill='#FBBC05'
                  d='M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z'
                />
                <path
                  fill='#EA4335'
                  d='M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z'
                />
              </svg>
              Google로 계속하기
            </Button>

            <div className='pt-4 text-center text-sm text-muted-foreground'>
              계속 진행하면{' '}
              <Link to='#' className='text-primary hover:underline'>
                이용약관
              </Link>{' '}
              및{' '}
              <Link to='#' className='text-primary hover:underline'>
                개인정보 처리방침
              </Link>
              에 동의하는 것으로 간주됩니다.
            </div>
          </CardContent>
        </Card>

        <p className='mt-6 text-center text-sm text-muted-foreground'>
          <Link to='/' className='text-primary hover:underline'>
            홈으로 돌아가기
          </Link>
        </p>
      </div>
    </div>
  )
}
