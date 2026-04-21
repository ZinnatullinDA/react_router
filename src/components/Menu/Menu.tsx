import { NavLink } from 'react-router-dom'
import { ROUTE_PATHS } from '@/app/providers/router/routePaths'

interface MenuItem {
  to: string
  label: string
  end?: boolean
}

const menuItems: MenuItem[] = [
  { to: ROUTE_PATHS.HOME, label: 'Главная', end: true },
  { to: ROUTE_PATHS.DRIFT, label: 'Дрифт-такси' },
  { to: ROUTE_PATHS.TIME_ATTACK, label: 'Time Attack' },
  { to: ROUTE_PATHS.FORZA, label: 'Forza Karting' },
]

export default function Menu() {
  return (
    <nav className="menu">
      {menuItems.map(({ to, label, end }) => (
        <NavLink
          className={({ isActive }) =>
            isActive ? 'menu__item menu__item-active' : 'menu__item'}
          end={end}
          key={to}
          to={to}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
