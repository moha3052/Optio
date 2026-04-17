import { useQuery } from '@tanstack/react-query'
import api from '@/lib/api'

interface AgentStatus {
  isRunning: boolean
  currentTask: string | null
  jobsFound: number
  applicationsGenerated: number
}

export function useAgentStatus() {
  return useQuery<AgentStatus>({
    queryKey: ['agent-status'],
    queryFn: async () => {
      const { data } = await api.get('/agents/status')
      return data
    },
    refetchInterval: (query) => (query.state.data?.isRunning ? 5000 : false),
  })
}
