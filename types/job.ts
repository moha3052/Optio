export type JobStatus = 'pending' | 'approved' | 'rejected'

export interface Job {
  id: string
  title: string
  company: string
  location: string
  description: string
  url: string
  salary?: string
  jobType: 'remote' | 'hybrid' | 'onsite'
  status: JobStatus
  foundAt: string
  createdAt: string
}
