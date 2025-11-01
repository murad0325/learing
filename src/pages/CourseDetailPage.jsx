import { useParams, Link } from 'react-router-dom'
import DashboardLayout from '../components/DashboardLayout'
import { Play, Download, MessageCircle, Star, Clock, Users, BookOpen, ChevronLeft } from 'lucide-react'
import { courses } from '../data/demoData'

const CourseDetailPage = () => {
  const { id } = useParams()
  const course = courses.find((c) => c.id === parseInt(id))

  if (!course) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
          <Link to="/courses" className="text-primary hover:underline">
            Back to Courses
          </Link>
        </div>
      </DashboardLayout>
    )
  }

  const lessons = [
    { id: 1, title: 'Introduction to React', duration: '15:30', type: 'video' },
    { id: 2, title: 'Setting up React Environment', duration: '20:45', type: 'video' },
    { id: 3, title: 'Components and Props', duration: '25:10', type: 'video' },
    { id: 4, title: 'State and Lifecycle', duration: '30:20', type: 'video' },
    { id: 5, title: 'React Hooks', duration: '35:15', type: 'video' },
  ]

  const resources = [
    { id: 1, name: 'React Documentation.pdf', size: '2.4 MB' },
    { id: 2, name: 'Code Examples.zip', size: '5.1 MB' },
    { id: 3, name: 'Assignment Template.docx', size: '120 KB' },
  ]

  const comments = [
    { id: 1, author: 'John Doe', text: 'Great course! Very helpful explanations.', time: '2 hours ago' },
    { id: 2, author: 'Jane Smith', text: 'Could you explain more about hooks?', time: '1 day ago' },
    { id: 3, author: 'Mike Johnson', text: 'The assignments are challenging but rewarding.', time: '2 days ago' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Back Button */}
        <Link
          to="/courses"
          className="inline-flex items-center text-primary hover:underline mb-4"
        >
          <ChevronLeft className="h-5 w-5 mr-1" />
          Back to Courses
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Header */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-primary bg-blue-50 px-3 py-1 rounded">
                  {course.category}
                </span>
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-secondary fill-current mr-1" />
                  <span className="font-semibold text-gray-900">{course.rating}</span>
                  <span className="text-gray-600 ml-2">({course.students} students)</span>
                </div>
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              <p className="text-gray-700 mb-6">{course.description}</p>
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <Users className="h-5 w-5 mr-2" />
                  {course.instructor}
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2" />
                  {course.duration}
                </div>
                <div className="flex items-center">
                  <BookOpen className="h-5 w-5 mr-2" />
                  {course.lessons} Lessons
                </div>
              </div>
            </div>

            {/* Video Player Section */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="aspect-video bg-gradient-to-br from-blue-400 to-purple-500 relative flex items-center justify-center">
                <Play className="h-16 w-16 text-white cursor-pointer hover:scale-110 transition" />
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded text-sm">
                  15:30 / 45:20
                </div>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Introduction to React</h2>
                <p className="text-gray-600">
                  Learn the fundamentals of React and build your first component.
                </p>
              </div>
            </div>

            {/* Lessons List */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Course Content</h2>
              <div className="space-y-2">
                {lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer"
                  >
                    <div className="flex items-center">
                      <div className="bg-primary text-white rounded-full w-8 h-8 flex items-center justify-center font-semibold mr-4">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{lesson.title}</h3>
                        <div className="flex items-center text-sm text-gray-600 mt-1">
                          <Play className="h-4 w-4 mr-1" />
                          {lesson.type === 'video' ? 'Video' : 'Reading'} • {lesson.duration}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {index < 2 ? '✓' : '○'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Discussion Section */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Discussion</h2>
              <div className="space-y-4 mb-6">
                {comments.map((comment) => (
                  <div key={comment.id} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex items-start">
                      <div className="bg-primary text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-3">
                        {comment.author.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-gray-900">{comment.author}</span>
                          <span className="text-sm text-gray-500">{comment.time}</span>
                        </div>
                        <p className="text-gray-700">{comment.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition">
                  Post
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Your Progress</h3>
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Overall Progress</span>
                  <span className="text-sm font-semibold text-gray-900">60%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-primary h-3 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Lessons Completed</span>
                  <span className="font-semibold">2 / 5</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Assignments</span>
                  <span className="font-semibold">1 / 3</span>
                </div>
              </div>
            </div>

            {/* Resources */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Download className="h-5 w-5 mr-2" />
                Resources
              </h3>
              <div className="space-y-3">
                {resources.map((resource) => (
                  <div
                    key={resource.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer"
                  >
                    <div className="flex items-center">
                      <Download className="h-5 w-5 text-primary mr-3" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">{resource.name}</p>
                        <p className="text-xs text-gray-500">{resource.size}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Course Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Price</span>
                  <span className="font-semibold text-primary">${course.price}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Duration</span>
                  <span className="font-semibold">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Level</span>
                  <span className="font-semibold">Beginner</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Language</span>
                  <span className="font-semibold">English</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default CourseDetailPage



