export interface Profile {
  name: string
  role: string
  location: string
  educationShort: string
  headline: string
  headlineEmphasis: string
  headlineSuffix: string
  summary: string
  email: string
  githubUrl: string
  linkedinUrl: string
  /** Opcional: deixado vazio para manter o número fora da página pública. */
  whatsappUrl?: string
}

export interface HighlightItem {
  label: string
  value: string
}

export type ProjectCategory = 'fullstack' | 'performance' | 'mobile'
export type ProjectFilterId = 'todos' | ProjectCategory

export interface ProjectFilterOption {
  id: ProjectFilterId
  label: string
}

export interface ProjectCase {
  id: string
  index: string
  category: ProjectCategory
  secondaryCategories?: ProjectCategory[]
  featured?: boolean
  eyebrow: string
  title: string
  summary: string
  context: string
  deliverables: string[]
  tags: string[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  summary: string
  highlights?: string[]
}

export interface EducationItem {
  institution: string
  degree: string
  period: string
  activities: string
}

export type SkillTabId = 'todas' | 'frontend' | 'backend' | 'cloud'

export interface SkillTabOption {
  id: SkillTabId
  label: string
}

export interface SkillGroup {
  id: string
  index: string
  tab: Exclude<SkillTabId, 'todas'>
  title: string
  description: string
  items: string[]
}

export type StationAlign = 'left' | 'right' | 'center'

export interface WorldStation {
  id: 'inicio' | 'sobre' | 'projetos' | 'experiencia' | 'habilidades' | 'contato'
  wp: string
  shortLabel: string
  biomeLabel: string
  align: StationAlign
  catSay: string
  dotColor: string
}
