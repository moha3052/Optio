'use client'

interface AgentStatusBannerProps {
  isRunning: boolean
}

export default function AgentStatusBanner({ isRunning }: AgentStatusBannerProps) {
  if (!isRunning) return null

  return (
    <div className="rounded-lg bg-blue-50 px-4 py-3 text-blue-800 dark:bg-blue-950 dark:text-blue-200">
      {/* TODO: Agent status with real-time updates */}
      Agent is running...
    </div>
  )
}
