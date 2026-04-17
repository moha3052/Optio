import { Briefcase, FileText, Mail, Calendar, TrendingUp, ChevronRight, Check, X, Clock } from 'lucide-react'
import Link from 'next/link'

/* ── mock data ─────────────────────────────────────── */
const stats = [
  { label: 'Jobs found',       value: '24',  sub: '+4 today' },
  { label: 'Pending review',   value: '4',   sub: 'Awaiting approval' },
  { label: 'Applications sent',value: '8',   sub: 'This month' },
  { label: 'Interviews',       value: '1',   sub: 'Scheduled' },
  { label: 'Response rate',    value: '37%', sub: 'Above avg.' },
]

const pendingJobs = [
  { id: '1', title: 'Senior Frontend Engineer', company: 'Stripe',  location: 'Remote',       salary: '$180k–$230k', match: 98 },
  { id: '2', title: 'Staff Engineer',           company: 'Vercel',  location: 'Remote',       salary: '$160k–$210k', match: 94 },
  { id: '3', title: 'React Lead',               company: 'Linear',  location: 'Hybrid / SF',  salary: '$150k–$190k', match: 91 },
  { id: '4', title: 'Frontend Architect',       company: 'Shopify', location: 'Remote',       salary: '$170k–$220k', match: 89 },
]

const recentApplications = [
  { company: 'Notion',    title: 'Frontend Engineer',       status: 'sent',  date: 'Apr 15' },
  { company: 'Figma',     title: 'Senior React Developer',  status: 'sent',  date: 'Apr 14' },
  { company: 'Loom',      title: 'Staff Frontend Engineer', status: 'draft', date: 'Apr 13' },
  { company: 'Intercom',  title: 'Frontend Lead',           status: 'sent',  date: 'Apr 11' },
  { company: 'Atlassian', title: 'Principal Engineer',      status: 'draft', date: 'Apr 10' },
]

const activityItems = [
  { icon: Briefcase, text: '4 new jobs matched your profile', time: '2h ago',  color: 'text-blue-500',  bg: 'bg-blue-50' },
  { icon: FileText,  text: 'Application generated for Stripe', time: '5h ago', color: 'text-green-600', bg: 'bg-green-50' },
  { icon: Mail,      text: 'Interview invite from Notion',      time: '1d ago', color: 'text-purple-500',bg: 'bg-purple-50' },
  { icon: Check,     text: 'Application sent to Figma',         time: '1d ago', color: 'text-green-600', bg: 'bg-green-50' },
  { icon: TrendingUp,text: 'Response rate up 12% this week',   time: '2d ago', color: 'text-orange-500',bg: 'bg-orange-50' },
]

const statusStyle: Record<string, string> = {
  sent:  'bg-green-50 text-green-700 border-green-200',
  draft: 'bg-gray-100 text-gray-600 border-gray-200',
}

/* ── page ──────────────────────────────────────────── */
export default function DashboardPage() {
  return (
    <div className="min-h-full bg-gray-50">
      <div className="mx-auto max-w-7xl space-y-6 p-6">

        {/* Page heading */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#0a0a0a]">Dashboard</h1>
            <p className="text-sm text-gray-400">Thursday, 17 April 2026</p>
          </div>
          <Link
            href="/jobs"
            className="flex items-center gap-1.5 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors"
          >
            Review jobs
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Action banner */}
        <div className="flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100">
              <Clock className="h-3.5 w-3.5 text-blue-600" />
            </span>
            <p className="text-sm text-blue-800">
              <span className="font-semibold">4 jobs</span> are waiting for your approval before applications are generated
            </p>
          </div>
          <Link
            href="/jobs"
            className="rounded-lg border border-blue-200 bg-white px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-50 transition-colors"
          >
            Review now
          </Link>
        </div>

        {/* Stats strip */}
        <div className="grid grid-cols-2 divide-x divide-y divide-gray-200 overflow-hidden rounded-xl border border-gray-200 bg-white sm:grid-cols-5 sm:divide-y-0">
          {stats.map(({ label, value, sub }) => (
            <div key={label} className="flex flex-col gap-1 px-5 py-4">
              <span className="text-2xl font-bold tracking-tight text-[#0a0a0a]">{value}</span>
              <span className="text-xs font-medium text-gray-600">{label}</span>
              <span className="text-[11px] text-gray-400">{sub}</span>
            </div>
          ))}
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* ── Job Queue ── */}
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-[#0a0a0a]">Job Queue</h2>
                <p className="text-xs text-gray-400">Approve to generate CV + cover letter</p>
              </div>
              <Link href="/jobs" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
                View all
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {pendingJobs.map((job) => (
                <div key={job.id} className="flex items-center justify-between px-5 py-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-[#0a0a0a]">{job.title}</p>
                      <span className="shrink-0 rounded-full bg-green-50 px-2 py-0.5 text-[10px] font-semibold text-green-700">
                        {job.match}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-400">{job.company} · {job.location} · {job.salary}</p>
                  </div>
                  <div className="ml-4 flex shrink-0 items-center gap-1.5">
                    <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-green-200 bg-green-50 text-green-600 hover:bg-green-100 transition-colors">
                      <Check className="h-3.5 w-3.5" />
                    </button>
                    <button className="flex h-7 w-7 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-400 hover:bg-red-100 transition-colors">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Activity ── */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-semibold text-[#0a0a0a]">Activity</h2>
              <p className="text-xs text-gray-400">Last 30 days</p>
            </div>

            {/* Mini stats */}
            <div className="grid grid-cols-2 divide-x divide-gray-100 border-b border-gray-100">
              {[
                { n: '24', l: 'Jobs found' },
                { n: '8',  l: 'Apps sent' },
                { n: '1',  l: 'Interviews' },
                { n: '37%',l: 'Response' },
              ].map(({ n, l }) => (
                <div key={l} className="flex flex-col items-center py-3">
                  <span className="text-lg font-bold text-[#0a0a0a]">{n}</span>
                  <span className="text-[10px] text-gray-400">{l}</span>
                </div>
              ))}
            </div>

            {/* Feed */}
            <div className="divide-y divide-gray-50 px-4 py-2">
              {activityItems.map(({ icon: Icon, text, time, color, bg }) => (
                <div key={text} className="flex items-start gap-3 py-2.5">
                  <div className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${bg}`}>
                    <Icon className={`h-3 w-3 ${color}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-700 leading-relaxed">{text}</p>
                    <p className="text-[10px] text-gray-400">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* ── Recent Applications ── */}
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white">
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
              <div>
                <h2 className="text-sm font-semibold text-[#0a0a0a]">Recent Applications</h2>
                <p className="text-xs text-gray-400">Review and approve before sending</p>
              </div>
              <Link href="/applications" className="text-xs text-gray-400 hover:text-gray-700 transition-colors">
                View all
              </Link>
            </div>
            <div className="divide-y divide-gray-100">
              {recentApplications.map((app) => (
                <div key={app.company + app.title} className="flex items-center justify-between px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-600">
                      {app.company[0]}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#0a0a0a]">{app.title}</p>
                      <p className="text-xs text-gray-400">{app.company} · {app.date}</p>
                    </div>
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold capitalize ${statusStyle[app.status]}`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── Quick actions ── */}
          <div className="rounded-xl border border-gray-200 bg-white">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-semibold text-[#0a0a0a]">Quick actions</h2>
            </div>
            <div className="space-y-2 p-4">
              {[
                { icon: Briefcase, label: 'Browse matched jobs',      href: '/jobs',         color: 'bg-blue-50 text-blue-600' },
                { icon: FileText,  label: 'View applications',         href: '/applications', color: 'bg-green-50 text-green-600' },
                { icon: Calendar,  label: 'Update job preferences',    href: '/profile',      color: 'bg-purple-50 text-purple-600' },
                { icon: TrendingUp,label: 'Upgrade for more searches', href: '/billing',      color: 'bg-orange-50 text-orange-600' },
              ].map(({ icon: Icon, label, href, color }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex items-center gap-3 rounded-lg border border-gray-100 p-3 text-sm text-gray-700 transition-colors hover:bg-gray-50 hover:border-gray-200"
                >
                  <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${color}`}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  {label}
                  <ChevronRight className="ml-auto h-3.5 w-3.5 text-gray-400" />
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
