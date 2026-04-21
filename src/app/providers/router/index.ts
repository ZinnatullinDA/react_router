import { createElement } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import routes from './routes'

const router = createBrowserRouter(routes)

export default function AppRouter() {
  return createElement(RouterProvider, { router })
}
