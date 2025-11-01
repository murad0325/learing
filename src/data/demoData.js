// Demo data for the application
export const courses = [
  {
    id: 1,
    title: 'Introduction to React',
    instructor: 'John Doe',
    category: 'Web Development',
    rating: 4.8,
    students: 1250,
    price: 49.99,
    image: 'https://via.placeholder.com/400x250?text=React+Course',
    description: 'Learn React from scratch with hands-on projects and real-world examples.',
    duration: '8 hours',
    lessons: 45,
  },
  {
    id: 2,
    title: 'Advanced JavaScript',
    instructor: 'Jane Smith',
    category: 'Programming',
    rating: 4.9,
    students: 980,
    price: 59.99,
    image: 'https://via.placeholder.com/400x250?text=JavaScript+Course',
    description: 'Master advanced JavaScript concepts including closures, promises, and async/await.',
    duration: '10 hours',
    lessons: 60,
  },
  {
    id: 3,
    title: 'UI/UX Design Fundamentals',
    instructor: 'Emily Johnson',
    category: 'Design',
    rating: 4.7,
    students: 2100,
    price: 39.99,
    image: 'https://via.placeholder.com/400x250?text=UI+UX+Design',
    description: 'Learn the principles of user interface and user experience design.',
    duration: '6 hours',
    lessons: 35,
  },
  {
    id: 4,
    title: 'Python for Data Science',
    instructor: 'Michael Brown',
    category: 'Data Science',
    rating: 4.6,
    students: 1750,
    price: 69.99,
    image: 'https://via.placeholder.com/400x250?text=Python+Data+Science',
    description: 'Explore data analysis, visualization, and machine learning with Python.',
    duration: '12 hours',
    lessons: 70,
  },
  {
    id: 5,
    title: 'Full Stack Web Development',
    instructor: 'Sarah Williams',
    category: 'Web Development',
    rating: 4.9,
    students: 890,
    price: 79.99,
    image: 'https://via.placeholder.com/400x250?text=Full+Stack',
    description: 'Build complete web applications using modern technologies.',
    duration: '20 hours',
    lessons: 100,
  },
  {
    id: 6,
    title: 'Mobile App Development',
    instructor: 'David Lee',
    category: 'Mobile Development',
    rating: 4.8,
    students: 1420,
    price: 64.99,
    image: 'https://via.placeholder.com/400x250?text=Mobile+App',
    description: 'Create native and cross-platform mobile applications.',
    duration: '15 hours',
    lessons: 80,
  },
]

export const categories = [
  { id: 1, name: 'Web Development', count: 45 },
  { id: 2, name: 'Programming', count: 38 },
  { id: 3, name: 'Design', count: 28 },
  { id: 4, name: 'Data Science', count: 32 },
  { id: 5, name: 'Mobile Development', count: 25 },
  { id: 6, name: 'Business', count: 20 },
]

export const testimonials = [
  {
    id: 1,
    name: 'Alex Thompson',
    role: 'Software Developer',
    text: 'This platform transformed my learning experience. The courses are comprehensive and the instructors are excellent!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Maria Garcia',
    role: 'Student',
    text: 'I love the interactive learning approach. The assignments and quizzes help me understand concepts better.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Robert Chen',
    role: 'Career Switcher',
    text: 'As someone switching careers, the structured courses and support from instructors have been invaluable.',
    rating: 5,
  },
]

export const users = [
  {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'instructor',
    joinedDate: '2023-01-15',
    coursesCount: 5,
  },
  {
    id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'student',
    joinedDate: '2023-02-20',
    coursesCount: 3,
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
    joinedDate: '2023-01-01',
    coursesCount: 0,
  },
]

// Analytics data for admin dashboard
export const analyticsData = {
  totalUsers: 1250,
  totalCourses: 45,
  totalRevenue: 125000,
  monthlyGrowth: 15,
}

export const chartData = [
  { name: 'Jan', users: 400, courses: 10 },
  { name: 'Feb', users: 500, courses: 15 },
  { name: 'Mar', users: 600, courses: 20 },
  { name: 'Apr', users: 750, courses: 25 },
  { name: 'May', users: 900, courses: 30 },
  { name: 'Jun', users: 1100, courses: 38 },
  { name: 'Jul', users: 1250, courses: 45 },
]



