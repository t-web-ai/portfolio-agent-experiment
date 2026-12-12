import { createElement } from 'react'
import type { RouteObject } from 'react-router-dom'
import AboutPage from '../pages/about/page'
import ContactPage from '../pages/contact/page'
import ExperiencePage from '../pages/experience/page'
import HomePage from '../pages/home/page'
import NotFoundPage from '../pages/not-found/page'
import ProjectsPage from '../pages/projects/page'
import SkillsPage from '../pages/skills/page'

const routeItems: RouteObject[] = [
  { path: '/', element: createElement(HomePage) },
  { path: '/about', element: createElement(AboutPage) },
  { path: '/projects', element: createElement(ProjectsPage) },
  { path: '/skills', element: createElement(SkillsPage) },
  { path: '/experience', element: createElement(ExperiencePage) },
  { path: '/contact', element: createElement(ContactPage) },
  { path: '*', element: createElement(NotFoundPage) },
]

export default routeItems
