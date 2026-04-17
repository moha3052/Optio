import type { Job } from '@/types/job'

interface JobCardProps {
  job: Job
}

export default function JobCard({ job }: JobCardProps) {
  return (
    <div className="rounded-lg border p-4">
      {/* TODO: Job card with approve/reject buttons */}
      <h3>{job.title}</h3>
    </div>
  )
}
