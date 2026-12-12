import portfolioJson from './portfolio.json'

export interface PortfolioProjectLink {
  label: string
  href: string
}

export interface PortfolioProject {
  name: string
  category: string
  description: string
  technologies: string[]
  links?: PortfolioProjectLink[]
}

export interface PortfolioSkill {
  name: string
  icon: string
  category: string
}

export interface PortfolioExperience {
  role: string
  organization: string
  period: string
  description: string
}

interface PortfolioData {
  projects: PortfolioProject[]
  skills: PortfolioSkill[]
  experience: PortfolioExperience[]
}

export const portfolioData: PortfolioData = portfolioJson
