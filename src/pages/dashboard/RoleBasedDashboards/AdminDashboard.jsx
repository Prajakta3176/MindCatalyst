import React, { useState } from 'react'
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  Database, 
  Settings,
  LogOut,
  Menu,
  X,
  BarChart3,
  Upload,
  Download,
  Plus,
  FileSpreadsheet,
  Bell,
  Search
} from 'lucide-react'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import Sidebar from '../../../components/ui/Sidebar'

// Import page components
import DataManagement from '../../data-management'
import TimetableGeneration from '../../timetable-generation'
import FacultyManagement from '../../faculty-management'
import TimetableView from '../../timetable-view'
import CurriculumManagement from '../../curriculum-management'

const AdminDashboard = ({ user }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)

  const navigation = [
    { 
      name: 'Dashboard', 
      href: '/admin/dashboard', 
      icon: LayoutDashboard, 
      current: location.pathname === '/admin/dashboard' 
    },
    { 
      name: 'Data Management', 
      href: '/data-management', 
      icon: Database, 
      current: location.pathname === '/data-management' 
    },
    { 
      name: 'Faculty Management', 
      href: '/admin/dashboard/faculty-management', 
      icon: Users, 
      current: location.pathname === '/admin/dashboard/faculty-management' 
    },
    { 
      name: 'Curriculum Management', 
      href: '/admin/dashboard/curriculum-management', 
      icon: BookOpen, 
      current: location.pathname === '/admin/dashboard/curriculum-management' 
    },
    { 
      name: 'Timetable Generation', 
      href: '/admin/dashboard/timetable-generation', 
      icon: Calendar, 
      current: location.pathname === '/admin/dashboard/timetable-generation' 
    },
    { 
      name: 'Timetable View', 
      href: '/admin/dashboard/timetable-view', 
      icon: Calendar, 
      current: location.pathname === '/admin/dashboard/timetable-view' 
    },
  ]

  const handleLogout = () => {
    // Add logout logic here
    navigate('/auth')
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
        user={user}
      />
      
      <main className={`transition-all duration-300 ${
        sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-60'
      } pt-16`}>
        <div className="p-6 space-y-6">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button
                type="button"
                className="lg:hidden -m-2.5 p-2.5 text-gray-700"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-muted-foreground">Manage your academic institution efficiently</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="search"
                  placeholder="Search..."
                  className="pl-10 w-64"
                />
              </div>
              <Button variant="outline" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Page content */}
          <Routes>
            <Route path="/" element={<AdminDashboardHome />} />
            <Route path="/data-management" element={<DataManagement />} />
            <Route path="/faculty-management" element={<FacultyManagement />} />
            <Route path="/curriculum-management" element={<CurriculumManagement />} />
            <Route path="/timetable-generation" element={<TimetableGeneration />} />
            <Route path="/timetable-view" element={<TimetableView />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

// Admin Dashboard Home Component
const AdminDashboardHome = () => {
  const [showStats, setShowStats] = useState(false)

  // Mock data
  const stats = {
    totalCourses: 156,
    totalFaculty: 45,
    totalStudents: 1200,
    activeTimetables: 8
  }

  const recentActivities = [
    { id: 1, action: 'New course added', item: 'CS307 - Data Structures', time: '2 hours ago', type: 'course' },
    { id: 2, action: 'Faculty updated', item: 'Dr. Rajesh Sharma', time: '4 hours ago', type: 'faculty' },
    { id: 3, action: 'Timetable generated', item: 'B.Tech CSE Sem 5', time: '1 day ago', type: 'timetable' },
    { id: 4, action: 'Bulk import completed', item: '25 courses imported', time: '2 days ago', type: 'import' }
  ]

  const quickActions = [
    {
      title: 'Data Management',
      description: 'Manage all institutional data',
      icon: Database,
      href: '/admin/data-management',
      color: 'bg-blue-500'
    },
    {
      title: 'Faculty Management',
      description: 'Manage faculty profiles and workload',
      icon: Users,
      href: '/admin/faculty-management',
      color: 'bg-green-500'
    },
    {
      title: 'Curriculum Management',
      description: 'Manage courses and curriculum',
      icon: BookOpen,
      href: '/admin/curriculum-management',
      color: 'bg-purple-500'
    },
    {
      title: 'Timetable Generation',
      description: 'Generate and manage timetables',
      icon: Calendar,
      href: '/admin/timetable-generation',
      color: 'bg-orange-500'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Courses</p>
              <p className="text-2xl font-bold text-foreground">{stats.totalCourses}</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Faculty</p>
              <p className="text-2xl font-bold text-foreground">{stats.totalFaculty}</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Users className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Students</p>
              <p className="text-2xl font-bold text-foreground">{stats.totalStudents}</p>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Active Timetables</p>
              <p className="text-2xl font-bold text-foreground">{stats.activeTimetables}</p>
            </div>
            <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
          <Button variant="outline" onClick={() => setShowStats(!showStats)}>
            <BarChart3 className="h-4 w-4 mr-2" />
            {showStats ? 'Hide Stats' : 'Show Stats'}
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => (
            <Link key={index} to={action.href}>
              <div className="bg-background rounded-lg border border-border p-4 hover:shadow-md transition-shadow cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className={`h-10 w-10 ${action.color} rounded-lg flex items-center justify-center`}>
                    <action.icon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground">{action.title}</h4>
                    <p className="text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activities</h3>
          <div className="space-y-3">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3 p-3 bg-background rounded-lg">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                  activity.type === 'course' ? 'bg-blue-100' :
                  activity.type === 'faculty' ? 'bg-green-100' :
                  activity.type === 'timetable' ? 'bg-orange-100' : 'bg-purple-100'
                }`}>
                  {activity.type === 'course' && <BookOpen className="h-4 w-4 text-blue-600" />}
                  {activity.type === 'faculty' && <Users className="h-4 w-4 text-green-600" />}
                  {activity.type === 'timetable' && <Calendar className="h-4 w-4 text-orange-600" />}
                  {activity.type === 'import' && <Upload className="h-4 w-4 text-purple-600" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.item}</p>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">System Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Database Status</span>
              <span className="text-sm font-medium text-green-600">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Timetable Generation</span>
              <span className="text-sm font-medium text-green-600">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Faculty Portal</span>
              <span className="text-sm font-medium text-green-600">Online</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Student Portal</span>
              <span className="text-sm font-medium text-green-600">Online</span>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Quick Actions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Additional Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Button variant="outline" className="w-full justify-start">
            <Upload className="h-4 w-4 mr-2" />
            Bulk Import
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Download className="h-4 w-4 mr-2" />
            Export Data
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <FileSpreadsheet className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
          <Button variant="outline" className="w-full justify-start">
            <Settings className="h-4 w-4 mr-2" />
            System Settings
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard