export default function Portfolio() {
  const projectMedia = {
    autonomous: [
      {
        title: "QCAR 2 track",
        type: "image",
        url: "/images/track.png",
      },
      {
        title: "Qcar 2",
        type: "image",
        url: "/images/qcar.png",
      },
    ],
    biocare: [
      {
        title: "Prosthetic Arm System",
        type: "image",
        url: "/images/biocare.png",
      },
    ],
  };

  const projects = [
    {
      title: "Autonomous Self-Driving Car Platform",
      subtitle: "ROS2 • Python • QCar2 • Computer Vision",
      description:
        "Developed ROS2-based perception and control pipelines for an autonomous vehicle platform, transitioning from simulation to real-world deployment. Collaborated with graduate researchers on navigation and sensor integration for mobile robotics systems.",
      highlights: [
        "ROS2 architecture and distributed node design",
        "Simulation-to-real robotics deployment",
        "Computer vision for lane and path detection",
        "Sensor integration and autonomy pipelines",
      ],
    },
    {
      title: "BioCare Club- Firmware Team Member",
      subtitle: "Sensors • Embedded Systems • Linux",
      description:
        "Developing a cross-platform React Native application to visualize real-time sensor data from ESP32 microcontrollers for embedded system monitoring. Designing UART communication between ESP32 and Arduino to reliably transmit EMG and force sensor data for motor control applications. Implementing unit and integration testing to validate end-to-end data flow and ensure system reliability.",
      highlights: [
        "Embedded Linux development environment",
        "Large-scale telecom software systems",
        "Debugging and performance analysis",
        "Automation and system validation tools",
      ],
    },
  ];

  const skills = {
    Languages: ["Python", "Java", "C/C++", "MATLAB"],
    Robotics: ["ROS2", "Computer Vision", "Autonomous Systems", "Sensor Fusion"],
    Software: ["Git", "Linux", "AutoCAD", "Logisim"],
    Concepts: ["Embedded Systems", "Algorithms", "Data Structures", "Software Engineering"],
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-6xl md:text-7xl font-black mb-2">
              Pulcherie Mbaye
            </h1>
            <p className="text-zinc-400 text-xl mb-6">
              Software Engineering Student
            </p>

            <p className="text-zinc-300 mb-8">
              Robotics, embedded systems, and autonomous vehicles enthusiast building real-world
              intelligent systems bridging software and hardware.
            </p>

            <div className="flex gap-4">
              <a href="#projects" className="bg-white text-black px-6 py-3 rounded-xl">
                Projects
              </a>

              <a href="https://github.com/PulcherieM" target="_blank" className="bg-white text-black px-6 py-3 rounded-xl transition" > GitHub </a> <a href="https://www.linkedin.com/in/pulcherie/" target="_blank" className="bg-white text-black px-6 py-3 rounded-xl transition" > LinkedIn </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-100 h-100 rounded-2xl bg-zinc-900 border border-zinc-700 flex items-center justify-center">
               <img
                  src="/images/profile.png"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-4xl font-bold mb-6">About Me</h2>
            <p className="text-zinc-300 mb-4">
              I am a Software Engineering student passionate about robotics, autonomous systems,
              and embedded software. I enjoy building systems that interact with the physical world.
            </p>
            <p className="text-zinc-400">
              My experience includes ROS2 robotics development, embedded systems at Nokia,
              and autonomous vehicle research projects.
            </p>
          </div>

      
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto space-y-20">

          {projects.map((project, index) => (
            <div key={index} className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold">{project.title}</h3>
                <p className="text-zinc-400">{project.subtitle}</p>
                <p className="text-zinc-300 mt-4">{project.description}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {projectMedia.autonomous && index === 0 && projectMedia.autonomous.map((m, i) => (
                  <div key={i} className="space-y-2">
                    <img src={m.url} className="w-full h-80 object-cover rounded-xl border border-zinc-800" />
                    <p className="text-center text-zinc-400">{m.title}</p>
                  </div>
                ))}

                {projectMedia.biocare && index === 1 && projectMedia.biocare.map((m, i) => (
                  <div key={i} className="space-y-2">
                    <img src={m.url} className="w-full h-96 object-cover rounded-xl border border-zinc-800" />
                    <p className="text-center text-zinc-400">{m.title}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Professional Journey</h2>

          <div className="space-y-10">
            <div className="p-8 border border-zinc-800 rounded-2xl bg-zinc-950">
              <h3 className="text-2xl font-bold">Nokia — Embedded Software Co-op</h3>
              <ul className="text-zinc-300 mt-4 list-disc ml-6 space-y-2">
                <li>Worked on embedded telecom systems and software debugging</li>
                <li>Developed automation tools for system validation</li>
                <li>Analyzed performance issues in large-scale infrastructure</li>
                <li>Collaborated with engineering teams on production systems</li>
              </ul>
              <div className="mt-4 h-40 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center">
                 <img
                  src="/images/nokia.png"
                  alt="nokia"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="p-8 border border-zinc-800 rounded-2xl bg-zinc-950">
              <h3 className="text-2xl font-bold">Vanguard — Cloud Software Engineer</h3>
              <ul className="text-zinc-300 mt-4 list-disc ml-6 space-y-2">

             <li>Enhanced application performance and improved code quality through refactoring and unit testing</li>
<li>Designed conditional CI/CD pipelines in Azure DevOps for testing and production, streamlining release approvals and reducing deployment errors by 35%</li>
<li>Authored technical documentation for pipeline setup, local development environments (Linux, Mac, Windows), and automated test plans to improve onboarding efficiency</li>
<li>Contributed to Kubernetes cluster design and setup, including disaster recovery planning and review of architecture materials to strengthen system reliability and scalability</li>
</ul>
              <div className="mt-4 h-40 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center">
                 <img
                  src="/images/vanguard.png"
                  alt="vanguard"
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="py-24 px-6 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">Tools & Languages</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skills).map(([k, v], i) => (
              <div key={i} className="p-6 border border-zinc-800 rounded-2xl bg-zinc-950">
                <h3 className="font-bold mb-4">{k}</h3>
                <div className="flex flex-wrap gap-2">
                  {v.map((s, j) => (
                    <span key={j} className="text-xs px-3 py-1 border border-zinc-700 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
