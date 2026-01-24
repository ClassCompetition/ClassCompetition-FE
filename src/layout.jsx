import { Link, useLocation, Outlet } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useState } from 'react'
import {
  Trophy,
  Users,
  Target,
  LayoutDashboard,
  Menu,
  LogOut,
  Settings,
  User,
  ChevronDown,
  X,
} from 'lucide-react'

const navigation = [
  { name: '대시보드', href: '/dashboard', icon: LayoutDashboard },
  { name: '내 팀', href: '/dashboard/teams', icon: Users },
  { name: '대회', href: '/dashboard/tournaments', icon: Trophy },
  { name: '전술 보드', href: '/dashboard/tactics', icon: Target },
]

function Sidebar({ className }) {
  const location = useLocation()
  const pathname = location.pathname

  return (
    <div className={cn('flex h-full flex-col', className)}>
      <div className='flex h-16 items-center gap-2 border-b border-border px-4'>
        <Link to='/dashboard' className='flex items-center gap-2'>
          <div className='flex h-8 w-8 items-center justify-center rounded-lg bg-primary'>
            <Trophy className='h-5 w-5 text-primary-foreground' />
          </div>
          <span className='text-lg font-bold text-foreground'>MatchUp</span>
        </Link>
      </div>

      <nav className='flex-1 space-y-1 p-4'>
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <item.icon className='h-5 w-5' />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className='border-t border-border p-4'>
        <div className='rounded-lg bg-muted/50 p-4'>
          <p className='text-sm font-medium text-foreground'>보유 포인트</p>
          <p className='mt-1 text-2xl font-bold text-primary'>1,500 P</p>
          <p className='mt-1 text-xs text-muted-foreground'>승부 예측에 사용하세요</p>
        </div>
      </div>
    </div>
  )
}

export default function DashboardLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className='flex min-h-screen bg-background'>
      {/* Desktop Sidebar */}
      <aside className='fixed inset-y-0 left-0 z-50 hidden w-64 border-r border-border bg-card lg:block'>
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      {mobileMenuOpen && (
        <>
          <div
            className='fixed inset-0 z-40 bg-black/50 lg:hidden'
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className='fixed inset-y-0 left-0 z-50 w-64 border-r border-border bg-card lg:hidden'>
            <div className='flex h-16 items-center justify-between px-4 border-b border-border'>
              <span className='text-lg font-bold'>메뉴</span>
              <Button variant='ghost' size='icon' onClick={() => setMobileMenuOpen(false)}>
                <X className='h-5 w-5' />
              </Button>
            </div>
            <Sidebar />
          </aside>
        </>
      )}

      {/* Main Content */}
      <div className='flex flex-1 flex-col lg:pl-64'>
        {/* Top Navigation */}
        <header className='sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur-xl sm:px-6'>
          {/* Mobile Menu Button */}
          <Button
            variant='ghost'
            size='icon'
            className='lg:hidden'
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className='h-5 w-5' />
            <span className='sr-only'>메뉴 열기</span>
          </Button>

          <div className='flex-1' />

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant='ghost' className='gap-2'>
                <Avatar className='h-8 w-8'>
                  <AvatarFallback className='bg-primary/10 text-primary'>U</AvatarFallback>
                </Avatar>
                <span className='hidden text-sm font-medium text-foreground sm:inline-block'>
                  사용자
                </span>
                <ChevronDown className='h-4 w-4 text-muted-foreground' />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align='end' className='w-48'>
              <DropdownMenuItem asChild>
                <Link to='/dashboard/profile'>
                  <User className='mr-2 h-4 w-4' />
                  프로필
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to='/dashboard/settings'>
                  <Settings className='mr-2 h-4 w-4' />
                  설정
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link to='/' className='text-destructive'>
                  <LogOut className='mr-2 h-4 w-4' />
                  로그아웃
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page Content */}
        <main className='flex-1 p-4 sm:p-6'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
