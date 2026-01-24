import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import DashboardLayout from './layout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Teams from './pages/Teams'
import Tournaments from './pages/Tournaments'
import TournamentCreate from './pages/TournamentCreate'
import TournamentDetail from './pages/TournamentDetail'
import Tactics from './pages/Tactics'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: 'dashboard',
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: 'teams',
            element: <Teams />,
          },
          {
            path: 'tournaments',
            element: <Tournaments />,
          },
          {
            path: 'tournaments/create',
            element: <TournamentCreate />,
          },
          {
            path: 'tournaments/:id',
            element: <TournamentDetail />,
          },
          {
            path: 'tactics',
            element: <Tactics />,
          },
        ],
      },
    ],
  },
])

export default router
