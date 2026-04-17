import type { Application } from '@/types/application'

interface ApplicationCardProps {
  application: Application
}

export default function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <div className="rounded-lg border p-4">
      {/* TODO: Application card */}
      <h3>{application.jobTitle}</h3>
    </div>
  )
}
