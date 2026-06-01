import Link from 'next/link'

interface Project {
  id: number
  title: string
  description: string
  technologies: string[]
  image: string
  liveUrl?: string
  githubUrl?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Learning Platform Design',
    description: 'A full-featured e-learning platform with course catalog, progress tracking, and interactive lessons. Built with modern technologies for optimal performance.',
    technologies: ['Figma'],
    image: '🛍️',
    liveUrl: 'https://www.figma.com/design/eQi6Zv1G7DZge1tPVDbB34/E-learning-Mobile-App?t=jEOV9EnRJ7I8LtMx-0',
    githubUrl: '#',
  },
  {
    id: 2,
    title: 'Grade 6 $ 8 Ministry Exam Preparation App Design',
    description: 'A comprehensive exam preparation app for grade 6 and 8 students. Features interactive quizzes, study materials, and performance analytics.',
    technologies: ['Figma'],
    image: '📊',
    liveUrl: 'https://www.figma.com/design/mqAqnaB8PbB3Rwh4byFnl4/ExamBank?node-id=0-1&p=f&t=rvjDkLs0X7SAQjyj-0',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Task Management App',
    description: 'Collaborative task management tool with real-time sync, team features, and powerful productivity tools. Fully responsive design.',
    technologies: ['React', 'Firebase', 'Redux', 'Material-UI'],
    image: '✓',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Music Streaming Service',
    description: 'Modern music streaming platform with playlist management, recommendations, and high-quality audio playback.',
    technologies: ['Vue.js', 'Python', 'WebSocket', 'Redis'],
    image: '🎵',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'AI Content Generator',
    description: 'AI-powered tool for generating creative content. Features batch processing, multiple output formats, and API access.',
    technologies: ['Next.js', 'OpenAI API', 'Vercel', 'PostgreSQL'],
    image: '🤖',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'Health Tracking App',
    description: 'Comprehensive health tracking application with wearable integration, meal logging, and fitness analytics.',
    technologies: ['React Native', 'Firebase', 'Expo', 'Chart.js'],
    image: '❤️',
    liveUrl: '#',
    githubUrl: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-white">Featured Projects</h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Here are some of my most recent projects. Each one showcases different skills and technologies.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-lg overflow-hidden border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 flex flex-col"
            >
              {/* Project Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-6xl overflow-hidden">
                <span className="group-hover:scale-110 transition-transform duration-300">
                  {project.image}
                </span>
              </div>

              {/* Project Info */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 text-xs rounded-full border border-gray-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto">
                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded transition-colors text-center"
                    >
                      Live Demo
                    </Link>
                  )}
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      className="flex-1 px-4 py-2 border border-gray-600 hover:border-purple-500 text-gray-300 hover:text-purple-400 text-sm font-semibold rounded transition-colors text-center"
                    >
                      GitHub
                    </Link>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects Button */}
        <div className="text-center mt-12">
          <Link
            href="#"
            className="inline-block px-8 py-3 border-2 border-blue-400 text-blue-400 font-semibold rounded-lg hover:bg-blue-400/10 transition-all duration-300"
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
