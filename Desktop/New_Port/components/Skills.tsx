interface Skill {
  name: string
  level: number
}

const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'Next.js', level: 90 },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Python', level: 85 },
      { name: 'PostgreSQL', level: 87 },
      { name: 'REST APIs', level: 92 },
    ],
  },
  {
    category: 'Tools & Others',
    skills: [
      { name: 'Git', level: 95 },
      { name: 'Docker', level: 85 },
      { name: 'AWS', level: 80 },
      { name: 'MongoDB', level: 85 },
    ],
  },
]

function SkillBar({ name, level }: Skill) {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="text-white font-semibold">{name}</span>
        <span className="text-blue-400 font-semibold">{level}%</span>
      </div>
      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-700"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-white">Skills & Expertise</h2>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          A comprehensive overview of my technical skills and proficiency levels.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.category}
              className="bg-gray-800/50 p-8 rounded-lg border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20"
            >
              <h3 className="text-2xl font-bold mb-8 text-blue-400">
                {category.category}
              </h3>
              <div>
                {category.skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-12">
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6 rounded-lg border border-blue-500/30 text-center">
            <p className="text-3xl font-bold text-blue-400 mb-2">5+</p>
            <p className="text-gray-400">Years Experience</p>
          </div>
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6 rounded-lg border border-blue-500/30 text-center">
            <p className="text-3xl font-bold text-purple-400 mb-2">50+</p>
            <p className="text-gray-400">Projects Done</p>
          </div>
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6 rounded-lg border border-blue-500/30 text-center">
            <p className="text-3xl font-bold text-blue-400 mb-2">30+</p>
            <p className="text-gray-400">Happy Clients</p>
          </div>
          <div className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 p-6 rounded-lg border border-blue-500/30 text-center">
            <p className="text-3xl font-bold text-purple-400 mb-2">15+</p>
            <p className="text-gray-400">Team Members</p>
          </div>
        </div>
      </div>
    </section>
  )
}
