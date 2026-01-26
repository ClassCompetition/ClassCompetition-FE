import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import DashboardLayout from './layout'
// import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Teams from './pages/Teams'
import TeamCreate from './pages/TeamCreate'
import TeamJoin from './pages/TeamJoin'
import TeamDetail from './pages/TeamDetail'
import TeamMatches from './pages/TeamMatches'
import Tournaments from './pages/Tournaments'
import TournamentCreate from './pages/TournamentCreate'
import TournamentDetail from './pages/TournamentDetail'
import TournamentSettings from './pages/TournamentSettings'
import TournamentMatchDetail from './pages/TournamentMatchDetail'
import Tactics from './pages/Tactics'
import Profile from './pages/Profile'
import Predict from './pages/Predict'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: 'login',
        element: <Login />,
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
            children: [
              {
                index: true,
                element: <Teams />,
              },
              {
                path: 'create',
                element: <TeamCreate />,
              },
              {
                path: 'join',
                element: <TeamJoin />,
              },
              {
                path: ':id',
                element: <TeamDetail />,
              },
              {
                path: ':id/matches',
                element: <TeamMatches />,
              },
            ],
          },
          {
            path: 'tournaments',
            children: [
              {
                index: true,
                element: <Tournaments />,
              },
              {
                path: 'create',
                element: <TournamentCreate />,
              },
              {
                path: ':id',
                element: <TournamentDetail />,
              },
              {
                path: ':id/settings',
                element: <TournamentSettings />,
              },
              {
                path: ':id/match/:matchId',
                element: <TournamentMatchDetail />,
              },
            ],
          },
          {
            path: 'tactics',
            element: <Tactics />,
          },
          {
            path: 'profile',
            element: <Profile />,
          },
          {
            path: 'predict',
            element: <Predict />,
          },
        ],
      },
    ],
  },
])

export default router
