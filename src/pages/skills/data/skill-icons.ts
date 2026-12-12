import {
  siExpress,
  siLaravel,
  siMailbox,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenapiinitiative,
  siPrisma,
  siReact,
  siRedis,
} from 'simple-icons'

export interface SkillIcon {
  hex: string
  path: string
}

const skillIcons: Record<string, SkillIcon> = {
  react: siReact,
  nextjs: siNextdotjs,
  nodejs: siNodedotjs,
  express: siExpress,
  laravel: siLaravel,
  prisma: siPrisma,
  mysql: siMysql,
  mongodb: siMongodb,
  redis: siRedis,
  queue: {
    hex: '77756e',
    path: 'M3 4h18v4H3zM3 10h18v4H3zM3 16h18v4H3z',
  },
  mail: siMailbox,
  api: siOpenapiinitiative,
}

export default skillIcons
