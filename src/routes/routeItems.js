import { createElement } from 'react'
import AboutPage from '../pages/about/page.jsx'
import ContactPage from '../pages/contact/page.jsx'
import ExperiencePage from '../pages/experience/page.jsx'
import HomePage from '../pages/home/page.tsx'
import NotFoundPage from '../pages/not-found/page.jsx'
import ProjectsPage from '../pages/projects/page.jsx'
import SkillsPage from '../pages/skills/page.jsx'

const routeItems = [
  { path: '/', element: createElement(HomePage) },
  { path: '/about', element: createElement(AboutPage) },
  { path: '/projects', element: createElement(ProjectsPage) },
  { path: '/skills', element: createElement(SkillsPage) },
  { path: '/experience', element: createElement(ExperiencePage) },
  { path: '/contact', element: createElement(ContactPage) },
  { path: '*', element: createElement(NotFoundPage) },
]

export default routeItems
