import { Link, useLocation, Outlet } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useState } from 'react'
import {
  Trophy,
  Users,
  Target,
  // LayoutDashboard,
  Menu,
  User,
  X,
  ChevronLeft,
  Vote,
} from 'lucide-react'
import { useUser } from '@/contexts/UserContext'

const navigation = [
  // { name: '대시보드', href: '/dashboard', icon: LayoutDashboard },
  { name: '내 팀', href: '/dashboard/teams', icon: Users },
  { name: '대회', href: '/dashboard/tournaments', icon: Trophy },
  { name: '승부예측', href: '/dashboard/predict', icon: Vote },
  { name: '전술 보드', href: '/dashboard/tactics', icon: Target },
  { name: '프로필', href: '/dashboard/profile', icon: User },
]

export function Sidebar({ className, collapsed = false, onToggleCollapse }) {
  const location = useLocation()
  const pathname = location.pathname

  return (
    <div
      className={cn(
        'flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 h-full',
        collapsed ? 'w-[72px]' : 'w-64',
        className,
      )}
    >
      <div className='flex items-center justify-between p-5 h-12'>
        {!collapsed && <div className='text-md font-semibold text-muted-foreground'>메뉴</div>}
        {onToggleCollapse && (
          <Button
            variant='ghost'
            size='icon'
            onClick={onToggleCollapse}
            className={cn('h-6 w-6 ml-auto', collapsed && 'mx-auto')}
          >
            <ChevronLeft
              className={cn('w-4 h-4 transition-transform', collapsed && 'rotate-180')}
            />
          </Button>
        )}
      </div>

      <nav className='flex-1 space-y-1 px-3 py-4 -mt-2'>
        {navigation.map((item) => {
          const isActive =
            item.href === '/dashboard'
              ? pathname === '/dashboard'
              : pathname === item.href || pathname.startsWith(item.href + '/')

          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 h-11 w-full',
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground bg-primary text-white'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                collapsed ? 'justify-center px-0' : 'justify-start',
              )}
            >
              <item.icon className='h-5 w-5 shrink-0' />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </nav>

      <div className='p-4 pb-20 lg:pb-5 border-t border-sidebar-border mt-auto shrink-0'>
        {!collapsed ? (
          <div className='rounded-lg bg-muted/50 p-3'>
            <div className='text-xs font-medium mb-1 text-muted-foreground whitespace-nowrap'>
              보유 포인트
            </div>
            <div className='text-lg font-bold text-primary'>1,500 P</div>
          </div>
        ) : (
          <div className='flex justify-center items-center h-10'>
            <span className='text-xs font-bold text-primary'>P</span>
          </div>
        )}
      </div>
    </div>
  )
}

export function TopHeader({ onMobileMenuClick, user }) {
  return (
    <header className='fixed top-0 left-0 right-0 z-50 flex h-16 items-center border-b border-border bg-white px-4 sm:px-6'>
      {/* 1. 모바일 메뉴 버튼 */}
      <Button variant='ghost' size='icon' className='lg:hidden mr-2' onClick={onMobileMenuClick}>
        <Menu className='h-5 w-5' />
      </Button>

      {/* 2. 로고 (헤더 좌측 고정) */}
      <Link to='/dashboard' className='flex items-center gap-2'>
        <div className='flex h-8 w-8 items-center justify-center rounded-lg text-white font-bold bg-primary'>
          매
        </div>
        <span className='text-lg font-bold text-foreground'>매점빵</span>
      </Link>

      <div className='flex-1' />

      {/* 3. 유저 정보 (헤더 우측) */}
      <Link
        to='/dashboard/profile'
        className='flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity'
      >
        <span className='hidden text-sm font-medium text-foreground sm:inline-block'>
          {user?.name}
        </span>
        <Avatar className='h-9 w-9 border border-border cursor-pointer'>
          {user?.avatar && <AvatarImage src={user.avatar} alt={user.name} />}
          <AvatarFallback className='text-xs text-white bg-primary'>
            {user?.name?.[0] || 'U'}
          </AvatarFallback>
        </Avatar>
      </Link>
    </header>
  )
}

export default function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const { user } = useUser()

  return (
    <div className='min-h-screen bg-background'>
      {/* 1. 최상단 고정 헤더 */}
      <TopHeader onMobileMenuClick={() => setMobileMenuOpen(true)} user={user} />

      {/* 2. 메인 레이아웃 컨테이너 */}
      <div className='pt-16 pl-6 flex min-h-screen'>
        {/* Desktop Sidebar */}
        <aside
          className={cn(
            'fixed left-0 top-16 bottom-0 z-40 hidden border-r border-border bg-card transition-all duration-300 lg:block',
            collapsed ? 'w-[72px]' : 'w-64',
          )}
        >
          <Sidebar collapsed={collapsed} onToggleCollapse={() => setCollapsed(!collapsed)} />
        </aside>

        {/* Mobile Sidebar */}
        {mobileMenuOpen && (
          <>
            <div
              className='fixed inset-0 z-50 bg-black/50 lg:hidden'
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside className='fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-card lg:hidden'>
              <div className='flex h-16 items-center justify-between px-4 border-b border-border'>
                <span className='font-bold text-lg'>MatchUp</span>
                <Button variant='ghost' size='icon' onClick={() => setMobileMenuOpen(false)}>
                  <X className='h-5 w-5' />
                </Button>
              </div>
              <Sidebar />
            </aside>
          </>
        )}

        {/* 3. Main Content Area */}
        <main
          className={cn(
            'flex-1 p-6 transition-all duration-300',
            // 사이드바 너비만큼 왼쪽 여백
            collapsed ? 'lg:pl-[72px]' : 'lg:pl-64',
          )}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
