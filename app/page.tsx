export default function Portfolio() {
  const projects = [
    {
      title: 'Queue Tracking Application',
      description:
        'A cross-platform queue management system built using React Native and Firebase.',
    },
    {
      title: 'Foodfolio',
      description:
        'An inventory management mobile application for Ola Takoyaki.',
    },
    {
      title: 'Event Ticketing System',
      description:
        'A PHP and Bootstrap-based ticketing and event management platform.',
    },
  ];

  const skills = [
    'React Native',
    'PHP',
    'Bootstrap',
    'Firebase',
    'JavaScript',
    'Cybersecurity',
    'Networking',
    'UI/UX Design',
  ];

  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-black text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Mannilo Gersin</h1>

        <p className="text-xl max-w-2xl mx-auto">
          BSIT Student | IT Support Specialist | Aspiring Data Analyst,
          Mobile Developer, and UX Designer
        </p>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-16">
        <section>
          <h2 className="text-3xl font-bold mb-6">About Me</h2>

          <div className="bg-white rounded-3xl shadow-md p-8">
            <p className="text-lg leading-relaxed">
              I am a BS Information Technology student passionate about
              technology, cybersecurity, mobile development, and user
              experience design.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Skills</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <div
                key={skill}
                className="bg-white rounded-2xl shadow-md p-4 text-center font-medium"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Projects</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-white rounded-3xl shadow-md p-6"
              >
                <h3 className="text-2xl font-semibold mb-3">
                  {project.title}
                </h3>

                <p>{project.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Certificates</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">
                Introduction to Visual Graphic Design
              </h3>

              <p className="text-gray-700">
                TESDA Online Program Certificate completed on March 13, 2025.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">
                Developing Designs for a Logo
              </h3>

              <p className="text-gray-700">
                TESDA Online Program Certificate completed on March 19, 2025.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">
                Developing Designs for Print Media
              </h3>

              <p className="text-gray-700">
                TESDA Online Program Certificate completed on March 25, 2025.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Experience</h2>

          <div className="bg-white rounded-3xl shadow-md p-8">
            <h3 className="text-2xl font-semibold mb-2">
              Internship at Afni
            </h3>

            <p>
              Assisted in technical support tasks, troubleshooting, and IT
              operations support while improving workplace communication and
              technical skills.
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold mb-6">Contact</h2>

          <div className="bg-white rounded-3xl shadow-md p-8 space-y-3">
            <p>
              <span className="font-semibold">Email:</span>{' '}
              mannilogersin@gmail.com
            </p>

            <p>
              <span className="font-semibold">GitHub:</span>{' '}
              github.com/ManniloGersin
            </p>

            <p>
              <span className="font-semibold">LinkedIn:</span>{' '}
              <a
                href="https://www.linkedin.com/in/mannilo-gersin-6835662a0"
                target="_blank"
                className="text-blue-600 underline"
              >
                linkedin.com/in/mannilo-gersin-6835662a0
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}