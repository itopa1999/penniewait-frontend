import { Outlet } from 'react-router-dom'
import CookieBanner from '../ui/CookieBanner'

export default function AppRouterLayout() {
  return (
    <>
      <Outlet />
      <CookieBanner />
    </>
  )
}
