import type { RouteObject } from 'react-router-dom'
import { ROUTE_NAMES } from './routeNames'

const routes: RouteObject[] = [
  {
    path: '/',
    lazy: async () => {
      const module = await import('@/components/Layout/MainLayout')
      return { Component: module.default }
    },
    children: [
      {
        index: true,
        id: ROUTE_NAMES.HOME,
        lazy: async () => {
          const module = await import('@/Page/HomePage')
          return { Component: module.default }
        },
      },
      {
        path: 'drift',
        id: ROUTE_NAMES.DRIFT,
        lazy: async () => {
          const module = await import('@/Page/DriftPage')
          return { Component: module.default }
        },
      },
      {
        path: 'timeattack',
        id: ROUTE_NAMES.TIME_ATTACK,
        lazy: async () => {
          const module = await import('@/Page/TimeAttackPage')
          return { Component: module.default }
        },
      },
      {
        path: 'forza',
        id: ROUTE_NAMES.FORZA,
        lazy: async () => {
          const module = await import('@/Page/ForzaPage')
          return { Component: module.default }
        },
      },
      {
        path: '*',
        id: ROUTE_NAMES.NOT_FOUND,
        lazy: async () => {
          const module = await import('@/Page/NotFoundPage')
          return { Component: module.default }
        },
      },
    ],
  },
]

export default routes
