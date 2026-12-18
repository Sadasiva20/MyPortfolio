
"use client";

import github from "../Icons/github.svg";
import linkedin from "../Icons/linkedin.svg";
import picture from "../Images/Picture3.webp";
import Image from "next/image";
import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen bg-primary">

      <main className="bg-primary text-white grow flex flex-col items-center justify-center px-4 py-12 font-sans">

        <section className="max-w-3xl text-center mb-8">

          {/* Profile Image */}
          <div className="flex justify-center items-center mb-6">
            <Image
              src={picture}
              alt="Portrait of Sadasiva Sankar"
              width={180}
              height={180}
              priority
              className="rounded-full object-cover w-36 h-36 sm:w-44 sm:h-44"
            />
          </div>

          {/* Professional Headline */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl mb-5 text-center font-bold tracking-wide font-custom2">
            Software Engineer | Full-Stack & Backend Development
          </h1>

          {/* Professional Introduction */}
          <p className="text-base sm:text-lg mb-6 leading-relaxed font-custom2 text-white/80 max-w-2xl mx-auto">
            I am a Software Engineer with experience developing full-stack
            applications, backend services, REST APIs, and cloud-integrated
            systems. My technical background includes React, Next.js,
            JavaScript, TypeScript, Java, Node.js, Python, and AWS, with
            experience working across frontend development, backend
            architecture, databases, and application performance optimization.
          </p>

          <p className="text-base sm:text-lg mb-6 leading-relaxed font-custom2 text-white/80 max-w-2xl mx-auto">
            I enjoy solving practical engineering problems, building reliable
            applications, and developing solutions that deliver meaningful
            value to users.
          </p>

          {/* Career Interests */}
          <p className="text-sm sm:text-base mb-8 text-white/90 font-custom2">
            <span className="font-semibold">
              Primary Interest:
            </span>{" "}
            Software Engineering
            <span className="mx-2 text-white/50">|</span>
            <span className="font-semibold">
              Also Open to:
            </span>{" "}
            Data Analytics & Business Intelligence
          </p>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">

            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-5 rounded-lg text-base sm:text-lg"
              type="button"
              onPress={() => router.push("/projects")}
            >
              View Selected Projects
            </Button>

            <Button
              className="bg-white/10 hover:bg-white/20 text-white border border-white/30 py-2 px-5 rounded-lg text-base sm:text-lg"
              type="button"
              onPress={() => router.push("/experience")}
            >
              View Experience
            </Button>

          </div>

        </section>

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
