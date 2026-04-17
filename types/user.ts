export type WorkPreference = 'remote' | 'hybrid' | 'onsite'

export interface UserProfile {
  id: string
  email: string
  fullName: string
  desiredJobTitle: string
  skills: string[]
  location: string
  workPreferences: WorkPreference[]
  cvContent: string
  language: string
  createdAt: string
  updatedAt: string
}
