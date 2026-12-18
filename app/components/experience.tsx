
"use client";

import { Card } from "@heroui/react";
import github from "../Icons/github.svg";
import linkedin from "../Icons/linkedin.svg";
import UpCancer from "../Images/UpCancer.webp";
import NexusHub from "../Images/NexusHub.webp";
import Oppia from "../Images/oppia.webp";
import SAS from "../Images/SAS.webp";
import Image from "next/image";

const cardData = [
  {
    id: 1,
    src: UpCancer,
    title: "Up Cancer",
    category: "Full-Stack Software Development",
    details: "React, Node.js, JavaScript, AWS, DynamoDB",
    description:
      "Developed React interfaces and Node.js backend services supporting user-management and operational workflows. Worked on REST APIs and database interactions to support application functionality.",
    outcome:
      "Improved API response performance by 40% through Node.js service optimization and DynamoDB query redesign.",
    link: "https://github.com/Sadasiva20/Up-Cancer-Workspace",
  },
  {
    id: 2,
    src: NexusHub,
    title: "NexusHub",
    category: "Hackathon Project",
    details:
      "Next.js, React, TypeScript, Tailwind CSS, Supabase, Vercel AI SDK",
    description:
      "Built a collaborative schema editor featuring real-time interaction and AI-assisted suggestions. Integrated frontend components with collaborative data functionality and AI-powered workflows.",
    outcome:
      "Combined collaborative editing and AI-assisted functionality into a single application experience.",
    link: "https://github.com/Sadasiva20/NexusHub",
  },
  {
    id: 3,
    src: Oppia,
    title: "Oppia",
    category: "Open-Source Contribution",
    details: "JavaScript, HTML, CSS, Python",
    description:
      "Contributed interface improvements and documentation updates to an open-source educational platform. Worked within an established codebase and followed existing project conventions.",
    outcome:
      "Contributed to the usability and documentation of an open-source learning platform.",
    link: "https://github.com/Sadasiva20/oppia/tree/develop",
  },
  {
    id: 4,
    src: SAS,
    title: "SAS Titanic Supervised Learning",
    category: "Data Analytics & Machine Learning",
    details: "SAS, SAS Viya, HTML, PDF, SAS Dataset",
    description:
      "Developed a supervised-learning workflow using the Titanic dataset. Used SAS tools to prepare data, perform analysis, and support the presentation of model results.",
    outcome:
      "Applied supervised-learning techniques to a structured dataset and produced supporting analytical reports.",
    link: "https://github.com/Sadasiva20/SAS",
  },
];

export default function Experience() {
  return (
    <div className="flex flex-col min-h-screen bg-primary overflow-hidden">
      <h1 className="text-3xl md:text-4xl font-bold text-white text-center font-custom2 pt-10">
        Projects
      </h1>

      <main className="grow flex flex-col items-center justify-center px-4 py-8">
        <p className="mx-auto mb-8 max-w-3xl text-center text-sm leading-relaxed text-white/80 font-custom2">
          A selection of software engineering and analytics projects
          demonstrating my experience building applications, developing
          backend functionality, contributing to open-source software,
          and applying data-driven techniques.
        </p>

        <div className="grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2">
          {cardData.map((card) => (
            <Card
              key={card.id}
              className="w-full border border-white/10 bg-contact/90 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-blue-400/50 hover:shadow-blue-950/30"
            >
              <Card.Content className="space-y-4 p-5">
                <div className="overflow-hidden rounded-[1.5rem]">
                  <Image
                    alt={`${card.title} project screenshot`}
                    src={card.src}
                    width={520}
                    height={260}
                    className="h-56 w-full object-cover transition-transform duration-300 hover:scale-105"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 520px"
                  />
                </div>

                <div className="space-y-3 text-white">
                  <p className="text-xs uppercase tracking-[0.24em] text-accent/75">
                    {card.category}
                  </p>

                  <h2 className="text-xl font-bold font-custom2">
                    {card.title}
                  </h2>

                  <p className="text-sm text-white/70">
                    <span className="font-semibold text-white/90">
                      Technologies:{" "}
                    </span>
                    {card.details}
                  </p>

                  <p className="text-sm leading-relaxed text-white/80">
                    {card.description}
                  </p>

                  <div className="border-l-2 border-blue-500/60 bg-white/5 px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                      Outcome
                    </p>
                    <p className="mt-1 text-sm italic leading-relaxed text-white/80">
                      {card.outcome}
                    </p>
                  </div>
                </div>
              </Card.Content>

              <Card.Footer className="flex justify-end px-5 pb-5 pt-0">
                <a
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${card.title} source code on GitHub`}
                  className="rounded-full bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  View on GitHub
                </a>
              </Card.Footer>
            </Card>
          ))}
        </div>
      </main>

      <footer className="bg-primary text-white py-6 text-center">
        <div className="flex flex-wrap justify-center items-center gap-6">
          <span className="text-base sm:text-lg font-custom2">
            &copy; {new Date().getFullYear()} Sadasiva Sankar
          </span>

          <a
            href="https://github.com/Sadasiva20?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <Image
              src={github}
              alt="GitHub"
              className="w-10 h-10 sm:w-12 sm:h-12 transition-transform hover:scale-110"
              width={48}
              height={48}
            />
          </a>

          <a
            href="https://www.linkedin.com/in/ssank31/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <Image
              src={linkedin}
              alt="LinkedIn"
              className="w-10 h-10 sm:w-12 sm:h-12 transition-transform hover:scale-110"
              width={48}
              height={48}
            />
          </a>
        </div>
      </footer>
    </div>
  );
}
