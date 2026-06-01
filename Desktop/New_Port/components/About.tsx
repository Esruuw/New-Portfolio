import Link from 'next/link'

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-white">About Me</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          {/* About Text */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gray-100">Hi, I&apos;m Esrael Wendimu</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              I&apos;m a passionate full-stack developer with a focus on creating seamless user experiences. With expertise in modern web technologies, I craft digital solutions that combine aesthetics with functionality.
            </p>
            <p className="text-gray-400 mb-6 leading-relaxed">
              My journey in tech has taken me through various industries, where I&apos;ve honed my skills in building scalable applications, optimizing performance, and mentoring junior developers.
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-500 mb-1">Experience</p>
                <p className="text-xl font-bold text-blue-400">2+ Years</p>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <p className="text-sm text-gray-500 mb-1">Projects Completed</p>
                <p className="text-xl font-bold text-purple-400">5+</p>
              </div>
            </div>

            {/* Download CV Button */}
            <Link
              href="https://drive.google.com/drive/u/0/home"
              className="inline-block px-6 py-2 border-2 border-blue-400 text-blue-400 font-semibold rounded-lg hover:bg-blue-400/10 transition-all duration-300"
            >
              Download Resume
            </Link>
          </div>

          {/* Education & Experience */}
          <div className="space-y-6">
            <div>
              <h4 className="text-xl font-bold text-white mb-2">Education</h4>
              <div className="space-y-3">
                <div className="border-l-2 border-blue-400 pl-4">
                  <p className="font-semibold text-white">Bachelor of Science in Software Engineering</p>
                  <p className="text-gray-400 text-sm">Debre Brehan University • 2024</p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-bold text-white mb-2">Professional Experience</h4>
              <div className="space-y-3">

                 <div className="border-l-2 border-purple-400 pl-4">
                  <p className="font-semibold text-white">UI/UX Designer</p>
                  <p className="text-gray-400 text-sm">Tech Automation(Remote) • February, 2025 - June 2025</p>
                </div>
                <div className="border-l-2 border-purple-400 pl-4">
                  <p className="font-semibold text-white">Associate ERP Specialist</p>
                  <p className="text-gray-400 text-sm">CNET • January, 2025 - December 2025</p>
                </div>
                <div className="border-l-2 border-purple-400 pl-4">
                  <p className="font-semibold text-white">Backend Developer </p>
                  <p className="text-gray-400 text-sm">CNET • January, 2026 - Present</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
