
import github from "../Icons/github.svg";
import linkedin from "../Icons/linkedin.svg";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Sadasiva Sankar",
  description:
    "Learn about Sadasiva Sankar, a software engineer with experience in full-stack development, backend services, cloud applications, AI workflows, and data analytics.",
  keywords: [
    "Sadasiva Sankar",
    "Software Engineer",
    "Full-Stack Development",
    "Backend Development",
    "Computer Science",
    "React",
    "Node.js",
    "AWS",
    "Data Analytics",
  ],
  alternates: {
    canonical: "https://sivasan29.com/about",
  },
  openGraph: {
    title: "About | Sadasiva Sankar Portfolio",
    description:
      "Software engineering background, professional experience, education, and technical interests.",
    url: "https://sivasan29.com/about",
    images: ["https://sivasan29.com/your-image-path.jpg"],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function About() {
  return (
    <div className="flex flex-col min-h-screen bg-primary">

      <header className="pt-8 pb-4">
        <h1 className="text-3xl md:text-4xl text-white font-bold text-center font-custom2">
          About
        </h1>
      </header>

      <main className="grow flex flex-col items-center px-4 py-8">

        <div className="w-full max-w-3xl">

          {/* Professional Overview */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 font-custom2">
              Professional Overview
            </h2>

            <p className="text-base md:text-lg text-white/85 leading-relaxed font-custom2">
              I am a Software Engineer with a background in Computer Science
              and Information Technology, focused on developing full-stack
              applications, backend services, REST APIs, and cloud-integrated
              systems. My experience includes working with React, Next.js,
              JavaScript, TypeScript, Java, Node.js, Python, AWS, and
              relational and NoSQL databases.
            </p>

            <p className="text-base md:text-lg text-white/85 leading-relaxed font-custom2 mt-4">
              I am particularly interested in application development,
              backend engineering, and solving practical technical problems.
              I also have experience in AI evaluation workflows and Data
              Analytics and Business Intelligence, giving me an additional
              perspective on working with data and technology.
            </p>
          </section>

          {/* Education */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 font-custom2">
              Education
            </h2>

            <div className="space-y-6">

              <div>
                <h3 className="text-xl font-semibold text-white font-custom2">
                  Master of Business Administration
                </h3>
                <p className="text-white/70 font-custom2">
                  Business Intelligence and Data Analytics
                </p>
                <p className="text-white/85 font-custom2">
                  Fayetteville State University | Expected December 2027
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white font-custom2">
                  Master of Science in Computer Science
                </h3>
                <p className="text-white/85 font-custom2">
                  University of Illinois Springfield | December 2023
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white font-custom2">
                  Bachelor of Science in Information Technology
                </h3>
                <p className="text-white/85 font-custom2">
                  University of North Carolina Wilmington | December 2020
                </p>
                <p className="text-white/70 font-custom2">
                  Computer Science Minor
                </p>
              </div>

            </div>
          </section>

          {/* Professional Experience */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-6 font-custom2">
              Professional Experience
            </h2>

            {/* Up Cancer */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-white mb-2 font-custom2">
                Software Engineer — Up Cancer
              </h3>

              <p className="text-base text-white/85 mb-4 leading-relaxed font-custom2">
                Developed and improved full-stack application features
                spanning React frontends, Node.js backend services, REST APIs,
                and AWS infrastructure.
              </p>

              <ul className="list-disc list-outside ml-5 space-y-2 text-base text-white/85 font-custom2">
                <li>
                  Developed React interfaces and Node.js REST APIs supporting
                  application functionality and user-management workflows.
                </li>
                <li>
                  Improved API response performance by approximately 40%
                  through Node.js service optimization and DynamoDB query
                  redesign.
                </li>
                <li>
                  Worked with AWS and database integrations to support
                  application data access and backend functionality.
                </li>
                <li>
                  Collaborated with stakeholders to develop and refine
                  application features based on product requirements.
                </li>
              </ul>
            </div>

            {/* Oppia */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-white mb-2 font-custom2">
                Web Application Developer — Oppia Foundation
              </h3>

              <p className="text-base text-white/85 mb-4 leading-relaxed font-custom2">
                Contributed to an open-source educational platform through
                frontend development and improvements to contributor-facing
                documentation.
              </p>

              <ul className="list-disc list-outside ml-5 space-y-2 text-base text-white/85 font-custom2">
                <li>
                  Implemented frontend improvements using JavaScript, HTML,
                  and CSS.
                </li>
                <li>
                  Contributed documentation and development workflow
                  improvements to support project contributors.
                </li>
                <li>
                  Worked within an established open-source codebase and
                  collaborative development environment.
                </li>
              </ul>
            </div>

            {/* Graduate Research Assistant */}
            <div className="mb-10">
              <h3 className="text-2xl font-bold text-white mb-2 font-custom2">
                Graduate Research Assistant — Fayetteville State University
              </h3>

              <p className="text-base text-white/85 mb-4 leading-relaxed font-custom2">
                Support research involving AI-assisted workflows and data
                processing for wildfire detection.
              </p>

              <ul className="list-disc list-outside ml-5 space-y-2 text-base text-white/85 font-custom2">
                <li>
                  Work with data preparation and annotation workflows to
                  support research datasets.
                </li>
                <li>
                  Contribute to data-processing workflows and tools used in
                  research activities.
                </li>
                <li>
                  Participate in workflows involving wildfire and smoke
                  detection research.
                </li>
              </ul>
            </div>

            {/* Outlier AI */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-2 font-custom2">
                AI Training and Evaluation — Outlier AI
              </h3>

              <p className="text-base text-white/85 mb-4 leading-relaxed font-custom2">
                Supported AI training and evaluation workflows focused on
                assessing model-generated outputs and technical accuracy.
              </p>

              <ul className="list-disc list-outside ml-5 space-y-2 text-base text-white/85 font-custom2">
                <li>
                  Evaluated AI-generated responses against defined quality
                  and technical criteria.
                </li>
                <li>
                  Identified errors, inconsistencies, and weaknesses in
                  model-generated outputs.
                </li>
                <li>
                  Applied structured evaluation processes and provided
                  feedback to support AI model development.
                </li>
              </ul>
            </div>

          </section>

          {/* Engineering Approach */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-white mb-4 font-custom2">
              How I Approach Engineering
            </h2>

            <p className="text-base md:text-lg text-white/85 leading-relaxed font-custom2">
              I approach software development by first understanding the
              problem, identifying requirements, and breaking complex tasks
              into manageable components. I value maintainable code,
              practical problem-solving, and thoughtful implementation.
            </p>

            <p className="text-base md:text-lg text-white/85 leading-relaxed font-custom2 mt-4">
              I enjoy learning new technologies, collaborating with others,
              and continuously improving my development skills while building
              applications that address real-world needs.
            </p>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white py-6 text-center">
        <div className="flex flex-wrap justify-center items-center gap-6">

          <span className="text-sm">
            &copy; {new Date().getFullYear()} Sadasiva Sankar
          </span>

          <a
            href="https://github.com/Sadasiva20?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit GitHub profile"
            className="text-white hover:text-blue-500"
          >
            <Image
              src={github}
              alt="GitHub"
              className="w-10 h-10 sm:w-12 sm:h-12 transition-transform transform hover:scale-125"
            />
          </a>

          <a
            href="https://www.linkedin.com/in/ssank31/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit LinkedIn profile"
            className="text-white hover:text-blue-500"
          >
            <Image
              src={linkedin}
              alt="LinkedIn"
              className="w-10 h-10 sm:w-12 sm:h-12 transition-transform transform hover:scale-125"
            />
          </a>

        </div>
      </footer>

    </div>
  );
}

