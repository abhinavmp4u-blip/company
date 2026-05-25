import {
  Search,
  AlertCircle,
  Calendar,
  CalendarDays,
  Infinity,
  CheckCircle2,
  RefreshCw,
  HelpCircle,
  PlusCircle,
  Flame,
} from 'lucide-react'
import './App.css'

const filters = [
  { label: 'Today', icon: <CalendarDays size={16} /> },
  { label: 'Tomorrow', icon: <CalendarDays size={16} /> },
  { label: 'This Week', icon: <CalendarDays size={16} /> },
  { label: 'This Month', icon: <CalendarDays size={16} /> },
  { label: 'All', icon: <Infinity size={16} />, active: true },
  { label: 'Registered', icon: <CheckCircle2 size={16} /> },
]

const trendingColors = [
  'bg-purple-600',
  'bg-red-500',
  'bg-orange-500',
]

function EventCard({ colorClass }: { colorClass: string }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-white shadow-sm border border-gray-100 min-h-[220px]">
      <div className="relative h-[140px] bg-gradient-to-br from-gray-200 to-gray-300">
        <span
          className={`absolute top-3 left-3 ${colorClass} text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1`}
        >
          <Flame size={12} />
          Trending
        </span>
        <div className="absolute bottom-3 right-3 flex -space-x-2">
          <div className="w-7 h-7 rounded-full bg-gray-400 border-2 border-white" />
          <div className="w-7 h-7 rounded-full bg-gray-500 border-2 border-white" />
        </div>
      </div>
      <div className="p-4">
        <div className="h-3 bg-gray-200 rounded w-3/4 mb-2" />
        <div className="h-3 bg-gray-100 rounded w-1/2" />
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="max-w-[1100px] mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 p-8 md:p-10 mb-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="md:w-[60%]">
            <h1 className="text-4xl md:text-[2.2rem] lg:text-[2.8rem] font-bold leading-[1.15] mb-3 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Explore &amp; Create
              <br />
              Extraordinary Events.
            </h1>
            <p className="text-gray-600 text-sm md:text-base max-w-lg">
              Organize your schedule, discover local gatherings, and connect
              with your community&mdash;all in one place.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button
              className="w-9 h-9 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Help"
            >
              <HelpCircle size={18} />
            </button>
            <button className="bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 text-sm shadow-md transition-all">
              <PlusCircle size={18} />
              Create Calendar
            </button>
            <button className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 text-sm shadow-md transition-all">
              <Calendar size={18} />
              Create Event
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mt-6 max-w-xl">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search events, topics, or locations..."
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-transparent transition-all"
            />
          </div>
        </div>
      </div>

      {/* No Calendars Warning */}
      <div className="rounded-2xl bg-red-100/70 border border-red-200/50 px-6 py-4 mb-6 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
          <AlertCircle size={20} className="text-white" />
        </div>
        <div>
          <p className="font-semibold text-gray-900 text-sm">
            No calendars found
          </p>
          <p className="text-gray-600 text-xs">
            Please create a calendar above to start managing your events.
          </p>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {filters.map((f) => (
          <button
            key={f.label}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              f.active
                ? 'bg-purple-600 text-white border-purple-600 shadow-md'
                : 'bg-white text-gray-600 border-gray-200 hover:border-purple-300 hover:text-purple-600'
            }`}
          >
            {f.icon}
            {f.label}
          </button>
        ))}
      </div>

      {/* Events Section */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <Calendar size={20} className="text-gray-700" />
          <h2 className="text-xl font-bold text-gray-900">Events</h2>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">12 events</span>
          <button className="flex items-center gap-1.5 text-sm text-gray-600 border border-gray-200 rounded-full px-4 py-1.5 bg-white hover:bg-gray-50 transition-colors">
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>
      </div>

      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
          <EventCard
            key={i}
            colorClass={trendingColors[i % trendingColors.length]}
          />
        ))}
      </div>
    </div>
  )
}

export default App
