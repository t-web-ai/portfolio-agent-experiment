import { useEffect } from 'react'
import { useLocation, useRoutes } from 'react-router-dom'
import routeItems from './routes/routeItems.js'
import SiteLayout from './shared/layout/SiteLayout.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  const routes = useRoutes(routeItems)

  return (
    <>
      <ScrollToTop />
      <SiteLayout>{routes}</SiteLayout>
    </>
  )
}
