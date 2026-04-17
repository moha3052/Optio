export type ApplicationStatus = 'draft' | 'approved' | 'sent'

export interface Application {
  id: string
  jobId: string
  jobTitle: string
  company: string
  status: ApplicationStatus
  cvContent: string
  coverLetterContent: string
  createdAt: string
  updatedAt: string
  sentAt?: string
}
