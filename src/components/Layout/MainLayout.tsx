import { Outlet } from 'react-router-dom'
import Menu from '../Menu/Menu'

export default function MainLayout() {
  return (
    <>
      <Menu />
      <main className="page">
        <Outlet />
      </main>
    </>
  )
}
