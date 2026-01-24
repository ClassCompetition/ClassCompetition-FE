import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Trophy,
  Users,
  Target,
  Zap,
  BarChart3,
  Shield,
  Gamepad2,
  Dribbble,
  ArrowRight,
  ChevronRight,
} from 'lucide-react'

export default function Home() {
  return (
    <div className='min-h-screen bg-background'>
      {/* Navigation */}
      <header className='fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl'>
        <div className='mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8'>
          <Link to='/' className='flex items-center gap-2'>
            <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary'>
              <Trophy className='h-5 w-5 text-primary-foreground' />
            </div>
            <span className='text-lg font-bold text-foreground'>Team MatchUp</span>
          </Link>

          <nav className='hidden items-center gap-6 md:flex'>
            <a
              href='#features'
              className='text-sm text-muted-foreground transition-colors hover:text-foreground'
            >
              기능
            </a>
            <a
              href='#sports'
              className='text-sm text-muted-foreground transition-colors hover:text-foreground'
            >
              지원 종목
            </a>
            <a
              href='#how-it-works'
              className='text-sm text-muted-foreground transition-colors hover:text-foreground'
            >
              이용 방법
            </a>
          </nav>

          <div className='flex items-center gap-3'>
            <Link to='/dashboard'>
              <Button variant='ghost' size='sm'>
                로그인
              </Button>
            </Link>
            <Link to='/dashboard'>
              <Button size='sm' className='bg-primary text-primary-foreground hover:bg-primary/90'>
                시작하기
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className='relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-32'>
        <div className='absolute inset-0 overflow-hidden'>
          <div className='absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl' />
          <div className='absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl' />
        </div>

        <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center'>
            <Badge
              variant='outline'
              className='mb-6 border-primary/30 bg-primary/5 text-primary'
            >
              <Zap className='mr-1 h-3 w-3' />
              대항전 운영의 새로운 기준
            </Badge>

            <h1 className='mx-auto max-w-4xl text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl'>
              <span className='block text-balance'>교내 대항전부터</span>
              <span className='block text-balance text-primary'>사내 리그까지</span>
            </h1>

            <p className='mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl'>
              팀 구성, 대진표 관리, 전술 보드까지.
              <br className='hidden sm:block' />
              대회 운영에 필요한 모든 것을 한 곳에서.
            </p>

            <div className='mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row'>
              <Link to='/dashboard'>
                <Button
                  size='lg'
                  className='w-full bg-primary text-primary-foreground hover:bg-primary/90 sm:w-auto'
                >
                  무료로 시작하기
                  <ArrowRight className='ml-2 h-4 w-4' />
                </Button>
              </Link>
              <a href='#features'>
                <Button size='lg' variant='outline' className='w-full sm:w-auto bg-transparent'>
                  기능 살펴보기
                </Button>
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className='mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-8'>
            {[
              { label: '등록된 팀', value: '2,500+' },
              { label: '진행된 대회', value: '850+' },
              { label: '활성 사용자', value: '15K+' },
              { label: '지원 종목', value: '4+' },
            ].map((stat) => (
              <div
                key={stat.label}
                className='rounded-xl border border-border bg-card/50 p-4 text-center backdrop-blur-sm sm:p-6'
              >
                <p className='text-2xl font-bold text-foreground sm:text-3xl'>{stat.value}</p>
                <p className='mt-1 text-sm text-muted-foreground'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id='features' className='border-t border-border bg-card/30 py-20 sm:py-32'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center'>
            <Badge variant='outline' className='mb-4'>
              핵심 기능
            </Badge>
            <h2 className='text-3xl font-bold text-foreground sm:text-4xl'>대회 운영의 모든 것</h2>
            <p className='mx-auto mt-4 max-w-2xl text-muted-foreground'>
              복잡한 대회 운영을 간단하게. 팀 관리부터 결과 기록까지 한 번에 해결하세요.
            </p>
          </div>

          <div className='mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
            {[
              {
                icon: Users,
                title: '팀 구성 & 관리',
                description:
                  '초대 코드로 간편하게 팀원을 모집하고, 종목별 프로필로 전력을 파악하세요.',
              },
              {
                icon: Trophy,
                title: '대진표 자동 생성',
                description:
                  '토너먼트, 리그 방식 모두 지원. 드래그로 간편하게 대진을 조정할 수 있습니다.',
              },
              {
                icon: Target,
                title: '전술 보드',
                description:
                  '종목별 맞춤 코트 위에서 포메이션을 구성하고 팀원과 공유하세요.',
              },
              {
                icon: BarChart3,
                title: '승부 예측',
                description:
                  '포인트를 걸고 경기 결과를 예측하세요. 예측 랭킹으로 재미를 더합니다.',
              },
              {
                icon: Shield,
                title: '권한 관리',
                description:
                  '팀장, 대회 관리자 권한 분리로 체계적인 대회 운영이 가능합니다.',
              },
              {
                icon: Zap,
                title: '실시간 업데이트',
                description:
                  '경기 결과 입력 즉시 대진표가 업데이트되어 모든 참가자가 확인할 수 있습니다.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className='group rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:bg-card/80'
              >
                <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                  <feature.icon className='h-6 w-6' />
                </div>
                <h3 className='text-lg font-semibold text-foreground'>{feature.title}</h3>
                <p className='mt-2 text-sm leading-relaxed text-muted-foreground'>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports Section */}
      <section id='sports' className='border-t border-border py-20 sm:py-32'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center'>
            <Badge variant='outline' className='mb-4'>
              지원 종목
            </Badge>
            <h2 className='text-3xl font-bold text-foreground sm:text-4xl'>
              다양한 종목을 하나의 플랫폼에서
            </h2>
            <p className='mx-auto mt-4 max-w-2xl text-muted-foreground'>
              e스포츠부터 실제 스포츠까지, 각 종목에 최적화된 기능을 제공합니다.
            </p>
          </div>

          <div className='mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
            {[
              {
                icon: Gamepad2,
                name: '리그 오브 레전드',
                description: '소환사의 협곡 맵, 포지션별 챔피언 관리',
                color: 'bg-[#529DCB]/10 text-[#529DCB]',
              },
              {
                icon: Dribbble,
                name: '축구 / 풋살',
                description: '축구장, 풋살장 전술 보드 지원',
                color: 'bg-[#71BF50]/10 text-[#71BF50]',
              },
              {
                icon: Trophy,
                name: '농구',
                description: '농구 코트 전술 보드, 포지션 관리',
                color: 'bg-[#ECA063]/10 text-[#ECA063]',
              },
              {
                icon: Trophy,
                name: '기타 종목',
                description: '배드민턴, 탁구 등 커스텀 종목 지원',
                color: 'bg-[#F3CC4F]/10 text-[#D46934]',
              },
            ].map((sport) => (
              <div
                key={sport.name}
                className='group rounded-xl border border-border bg-card p-6 text-center transition-all hover:border-primary/50'
              >
                <div
                  className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${sport.color}`}
                >
                  <sport.icon className='h-8 w-8' />
                </div>
                <h3 className='text-lg font-semibold text-foreground'>{sport.name}</h3>
                <p className='mt-2 text-sm text-muted-foreground'>{sport.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id='how-it-works' className='border-t border-border bg-card/30 py-20 sm:py-32'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='text-center'>
            <Badge variant='outline' className='mb-4'>
              이용 방법
            </Badge>
            <h2 className='text-3xl font-bold text-foreground sm:text-4xl'>
              3단계로 시작하는 대회 운영
            </h2>
          </div>

          <div className='mt-16 grid gap-8 md:grid-cols-3'>
            {[
              {
                step: '01',
                title: '팀 생성 & 모집',
                description: '팀을 만들고 초대 코드를 공유하여 팀원을 모집하세요.',
              },
              {
                step: '02',
                title: '대회 개설',
                description:
                  '종목과 방식을 선택하고 참가 팀을 등록하면 대진표가 자동 생성됩니다.',
              },
              {
                step: '03',
                title: '경기 진행 & 기록',
                description: '경기 결과를 입력하면 승자가 자동으로 다음 라운드에 진출합니다.',
              },
            ].map((item) => (
              <div key={item.step} className='relative'>
                <div className='mb-4 text-5xl font-bold text-primary/20'>{item.step}</div>
                <h3 className='text-xl font-semibold text-foreground'>{item.title}</h3>
                <p className='mt-2 text-muted-foreground'>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='border-t border-border py-20 sm:py-32'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#529DCB]/15 via-[#71BF50]/10 to-[#F3CC4F]/15 p-8 sm:p-16'>
            <div className='relative text-center'>
              <h2 className='text-3xl font-bold text-foreground sm:text-4xl'>
                지금 바로 대회를 시작하세요
              </h2>
              <p className='mx-auto mt-4 max-w-xl text-muted-foreground'>
                무료로 팀을 만들고, 대회를 개설하고, 전술을 공유하세요.
              </p>
              <Link to='/dashboard'>
                <Button size='lg' className='mt-8 bg-primary text-primary-foreground hover:bg-primary/90'>
                  무료로 시작하기
                  <ChevronRight className='ml-1 h-4 w-4' />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t border-border bg-card/50 py-12'>
        <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
          <div className='flex flex-col items-center justify-between gap-4 sm:flex-row'>
            <div className='flex items-center gap-2'>
              <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary'>
                <Trophy className='h-5 w-5 text-primary-foreground' />
              </div>
              <span className='text-lg font-bold text-foreground'>Team MatchUp</span>
            </div>
            <p className='text-sm text-muted-foreground'>
              © 2026 Team MatchUp. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
