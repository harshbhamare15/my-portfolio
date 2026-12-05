import React from "react";
import { Github, ExternalLink } from "lucide-react";
import netflixImg from "./images/netflix.png";
import spotifyImg from "./images/spotify.png";
import speedtestImg from "./images/sppedtest.png";
import todolistImg from "./images/todolist.png";
import finoraImg from "./images/finora.png";

interface Project {
  title: string;
  period: string;
  description: React.ReactNode;
  tags: string[];
  websiteUrl?: string;
  sourceUrl: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "Finora – Personal Finance Dashboard",
    period: "December 2026",
    description: (
      <>
        A premium dark-themed{" "}
        <span className="text-black underline">
          personal finance and wealth dashboard
        </span>{" "}
        with a Future Self Simulator that projects your net worth live as you
        change your savings, spending and returns. It also includes an animated
        Financial Health Score, savings goals, virtual cards with a freeze
        option, instant chart updates when you add transactions, and a
        downloadable PDF report, all in a responsive, user-friendly interface.
      </>
    ),
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "framer-motion",
      "Recharts",
    ],
    websiteUrl: "https://finora-hub.vercel.app/",
    sourceUrl: "https://github.com/harshbhamare15/finora-dashboard",
    image: finoraImg.src,
  },
  {
    title: "TodoList",
    period: "February 2024 - March 2024",
    description: (
      <>
        A simple and efficient{" "}
        <span className="text-black underline">
          task management web application
        </span>{" "}
        that enables users to easily add, edit, and delete tasks in an organized
        manner. The app is designed with a clean and user-friendly interface,
        ensuring a smooth and intuitive experience for users of all levels. It
        helps users stay productive by managing their daily tasks effectively,
        providing a seamless workflow and a clutter-free environment for better
        focus and task tracking.
      </>
    ),
    tags: ["JavaScript", "React", "Tailwind CSS"],
    sourceUrl: "https://github.com/harshbhamare15/TodoList",
    image: todolistImg.src,
  },
  {
    title: "Reaction-Speed-Tester",
    period: "February 2024 - March 2024",
    description: (
      <>
        A fun and{" "}
        <span className="text-black underline">
          interactive game built with JavaScript
        </span>{" "}
        that measures the user’s reaction time and helps improve focus and
        reflex speed. It features a simple and user-friendly interface, making
        it easy to play while providing an engaging and responsive experience.
        The game allows users to test their speed, stay focused, and gradually
        improve their performance through repeated attempts.
      </>
    ),
    tags: ["JavaScript", "Game UI", "Web App"],
    sourceUrl: "https://github.com/harshbhamare15/Reaction-Speed-Tester",
    image: speedtestImg.src,
  },
  {
    title: "Spotify-Clone",
    period: "February 2024 - March 2024",
    description: (
      <>
        A modern{" "}
        <span className="text-black underline">
          Spotify-inspired music streaming interface
        </span>{" "}
        that offers playlist management, interactive controls, and a clean,
        responsive layout. It is designed to provide a smooth and user-friendly
        experience, allowing users to easily browse, manage, and play music. The
        interface ensures seamless navigation and an engaging design, making
        music interaction simple and enjoyable across different devices.
      </>
    ),
    tags: ["HTML", "CSS", "JavaScript"],
    sourceUrl: "https://github.com/harshbhamare15/Spotify-Clone",
    image: spotifyImg.src,
  },
  // {
  //   title: "Netflix-Clone",
  //   period: "February 2024 - March 2024",
  //   description: (
  //     <>
  //       A responsive{" "}
  //       <span className="text-black underline">Netflix-inspired web app</span>{" "}
  //       built using HTML, CSS, and JavaScript, featuring a sleek UI and dynamic
  //       movie browsing experience. It offers a clean and user-friendly
  //       interface, allowing users to explore content easily with smooth
  //       navigation. The design ensures a consistent and enjoyable experience
  //       across different devices and screen sizes.
  //     </>
  //   ),
  //   tags: ["HTML", "CSS", "Responsive Design"],
  //   sourceUrl: "https://github.com/harshbhamare15/Netflix-Clone",
  //   image: netflixImg.src,
  // },
];

export default function Projects() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="inline-block bg-black text-white text-xs font-semibold px-4 py-1.5 rounded-full mb-4">
          My Projects
        </span>
        <h2 className="text-5xl font-stretch-1000% text-black leading-tight mb-4">
          Check out my latest work
        </h2>
        <p className="text-gray-500 text-base max-w-xl mx-auto">
          I&apos;ve worked on a variety of projects, from simple websites to
          complex web applications. Here are a few of my favorites.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="border border-gray-200 rounded-xl overflow-hidden bg-white hover:shadow-md transition-shadow flex flex-col"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full aspect-[16/7.5] object-cover object-top"
            />

            <div className="p-2 flex flex-col flex-1">
              <h3 className="text-base font-bold text-black leading-snug mb-1">
                {project.title}
              </h3>
              <p className="text-xs text-black mb-3">{project.period}</p>
              <div className="text-sm text-gray-700 leading-relaxed mb-4 flex-1">
                {project.description}
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-black px-2.5 py-1 rounded-full border border-gray-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <a
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 bg-black text-white text-sm font-medium px-2.5 py-0.5 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  <Github size={15} />
                  Source
                </a>
                {project.websiteUrl && (
                  <a
                    href={project.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 border border-gray-300 text-black text-sm font-medium px-2.5 py-0.5 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
