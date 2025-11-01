import DashboardLayout from '../components/DashboardLayout'
import { BookOpen, Users, Award, TrendingUp, Clock, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { courses } from '../data/demoData'
import { useAuth } from '../context/AuthContext'

const Dashboard = () => {
  const { user } = useAuth()

  const stats = [
    { icon: BookOpen, label: 'Enrolled Courses', value: 5, color: 'bg-blue-500' },
    { icon: Award, label: 'Certificates', value: 2, color: 'bg-green-500' },
    { icon: Clock, label: 'Study Hours', value: '24.5', color: 'bg-yellow-500' },
    { icon: TrendingUp, label: 'Progress', value: '78%', color: 'bg-purple-500' },
  ]

  const recentCourses = courses.slice(0, 3)
  const upcomingAssignments = [
    { id: 1, course: 'Introduction to React', title: 'Assignment 3: Components', dueDate: '2024-01-20' },
    { id: 2, course: 'Advanced JavaScript', title: 'Quiz: Async Programming', dueDate: '2024-01-22' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name || 'Student'}!
          </h1>
          <p className="text-gray-600">
            Continue your learning journey and track your progress.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`${stat.color} p-3 rounded-lg`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Recent Courses */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Continue Learning</h2>
            <Link to="/courses" className="text-primary hover:underline flex items-center">
              View All <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recentCourses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="group cursor-pointer"
              >
                <div className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition">
                  <div className="h-40 bg-gradient-to-br from-blue-400 to-purple-500 relative">
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition flex items-center justify-center">
                      <BookOpen className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-primary transition">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{course.instructor}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-yellow-500 text-sm">★★★★★</span>
                        <span className="text-sm text-gray-600 ml-2">{course.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">{course.duration}</span>
                    </div>
                    <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">60% Complete</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Upcoming Assignments */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Upcoming Assignments</h2>
            <Link to="/dashboard/assignments" className="text-primary hover:underline flex items-center">
              View All <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="space-y-4">
            {upcomingAssignments.map((assignment) => (
              <div
                key={assignment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div>
                  <h3 className="font-medium text-gray-900">{assignment.title}</h3>
                  <p className="text-sm text-gray-600">{assignment.course}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">Due Date</p>
                  <p className="text-sm text-red-600">{assignment.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link
              to="/courses"
              className="p-4 bg-blue-50 rounded-lg text-center hover:bg-blue-100 transition"
            >
              <BookOpen className="h-8 w-8 text-primary mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Browse Courses</p>
            </Link>
            <Link
              to="/dashboard/assignments"
              className="p-4 bg-green-50 rounded-lg text-center hover:bg-green-100 transition"
            >
              <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">View Assignments</p>
            </Link>
            <Link
              to="/dashboard/library"
              className="p-4 bg-purple-50 rounded-lg text-center hover:bg-purple-100 transition"
            >
              <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Library</p>
            </Link>
            <Link
              to="/dashboard/settings"
              className="p-4 bg-yellow-50 rounded-lg text-center hover:bg-yellow-100 transition"
            >
              <TrendingUp className="h-8 w-8 text-yellow-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Settings</p>
            </Link>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard



