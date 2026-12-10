"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Building2, Calendar, MapPin } from "lucide-react"
import Image from "next/image"

export default function Experience() {
  const experiences = [
    {
      company: "XTrace",
      logo: "/placeholder-logo.svg",
      position: "AI / Software Engineer",
      type: "Startup",
      duration: "Jul 2026 - Oct 2026",
      location: "San Francisco, California, United States",
      remote: false,
      description: [
        "Built agent context, memory, and evaluation infrastructure end to end in Python, Node, and TypeScript with the founding team at a Stanford-founded, Draper Associates-backed startup.",
        "Owned evals and observability that catch bad or low-quality agent output before it reaches users, turning every recurring failure into an automated regression check.",
        "Prototyped, evaluated, and shipped features fast; tried new models as they released, re-ran the evals, and kept or killed changes based on measured quality.",
      ],
      skills: ["Python", "TypeScript", "Node.js", "LLM Evals", "Agent Memory", "Context Management", "Observability", "Regression Testing"],
    },
    {
      company: "Pyxis Technologies LLC",
      logo: "/images/pyxis-logo.jpeg",
      position: "Software Engineer Intern",
      type: "Internship",
      duration: "Feb 2026 - Jun 2026",
      location: "Plymouth, Michigan, United States",
      remote: true,
      description: [
        "Build and maintain full-stack web applications (React, Node.js, FastAPI) for monitoring industrial machines, visualizing gauging data, and managing production workflows across manufacturing operations.",
        "Design RESTful APIs and data pipelines pulling measurement and sensor data from production equipment into cloud and on-prem databases (PostgreSQL, Redis), enabling real-time monitoring and historical analysis.",
        "Integrate AI/ML models for predictive maintenance, anomaly detection in gauging data, and computer vision for automated part inspection, building natural-language interfaces over machine data using local LLMs.",
        "Deploy ML inference services on edge devices using local LLMs/SLMs (Gemma) to build operator assistants and on-device applications for factory floor engineers.",
        "Collaborate with controls engineers to interface software with PLCs and industrial protocols (OPC UA, MQTT, EtherNet/IP), bridging manufacturing hardware and cloud analytics.",
        "Implement automated test coverage (pytest), containerized builds (Docker), and CI/CD pipelines via GitHub Actions across distributed edge and cloud environments.",
      ],
      skills: [
        "React",
        "Node.js",
        "FastAPI",
        "Python",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Docker",
        "GitHub Actions",
        "CI/CD",
        "AI/ML",
        "LLM",
        "Gemma",
        "Computer Vision",
        "Predictive Maintenance",
        "OPC UA",
        "MQTT",
        "EtherNet/IP",
        "PLC Integration",
        "Edge Computing",
        "Industrial IoT",
        "pytest",
      ],
    },
    {
      company: "IntraIntel.ai",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IntraIntel-mqhgll30aYzIVnkTM6FrLJcXgVlFnX.jpeg",
      position: "Software Engineer Intern",
      type: "Internship",
      duration: "Jun 2025 - Sep 2025",
      location: "Fairfax, Virginia, United States",
      remote: true,
      description: [
        "Built a RAG-based multi-agent system with Model Context Protocol for clinical and medical question answering for healthcare analytics.",
        "Built an LLM evaluation system with Flask/Fast API and React/Electron, reducing testing time by 90% and boosting model accuracy by over 10%.",
        "Built an enterprise AI knowledge assistant that unifies intranet, cloud (Google Drive/Dropbox/Box/OneDrive), and on-device data into a single semantic + graph search experience; cut time-to-information for users via retrieval-augmented generation (Python, Fast API, FAISS, Neo4j).",
        "Built a Neo4j-backed Graph-RAG (Cypher/GDS + FAISS/BERT + rerank) that sped up retrieval and improved grounding/citations for a production LLM assistant (Python, FastAPI, gRPC).",
        "Built a production-style AI assistant with tool use/function-calling for search, file read, and summarization; delivered citation-backed answers and improved task success on internal evals.",
        "Built a video-diffusion pipeline to generate privacy-safe clinical training videos for a restorative therapies company. Stack: PyTorch, Diffusers/AnimateDiff, MONAI, pydicom, OpenCV/FFmpeg. Added PHI safeguards (de-ID, k-NN leakage checks, watermarking) and evaluated with FVD/SSIM and task-based downstream metrics.",
        "Real-time video streaming: Related experience—set up low-latency demo streams (pre-generated clips played via WebRTC/HLS), plus tooling with OpenCV/FFmpeg.",
        "The stack included PyTorch, Hugging Face Diffusers/AnimateDiff, ControlNet for mask/pose guidance, MONAI and pydicom for medical data handling, and OpenCV/FFmpeg for I/O and transcoding; training used mixed precision, optical-flow/temporal consistency losses, and Dockerized GPU nodes with W&B tracking.",
      ],
      skills: [
        "Python",
        "Fast API",
        "Flask",
        "React",
        "Electron",
        "TypeScript",
        "RAG",
        "FAISS",
        "Neo4j",
        "Cypher",
        "BERT",
        "gRPC",
        "PyTorch",
        "TensorFlow",
        "Hugging Face",
        "Diffusers",
        "AnimateDiff",
        "ControlNet",
        "MONAI",
        "OpenCV",
        "FFmpeg",
        "WebRTC",
        "HLS",
        "Docker",
        "W&B",
        "Google Cloud Platform",
        "LLM",
        "Model Context Protocol",
      ],
    },
    {
      company: "ACM@UCR",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/acm-3oGZqkHG434SdgiOHw7ZPWodHnoBBG.jpeg",
      position: "AI Software Developer",
      type: "Part-time",
      duration: "Mar 2025 - Jun 2025",
      location: "Riverside, California, United States",
      remote: false,
      description: [
        "Worked on SWE AI Agent Project similar to Devin.ai",
        "Developed and optimized an AI-driven SWE Agent using LLM technologies like Hugging Face Transformers to automate software engineering workflows.",
        "Designed machine learning models for code analysis, bug detection, and intelligent recommendations, enhancing developer productivity.",
        "Integrated and optimized open-source LLMs (e.g., Deepseek R1, LLama 3.3, GPT-4) for task automation and intelligent decision-making.",
        "Collaborated with cross-functional teams, including engineers, and project leads, to integrate AI solutions and ensure continuous improvement through iterative feedback.",
      ],
      skills: [
        "Python",
        "LLM",
        "Hugging Face",
        "Transformers",
        "Deepseek R1",
        "LLama 3.3",
        "GPT-4",
        "Machine Learning",
        "AI/ML",
        "Code Analysis",
        "Natural Language Processing",
      ],
    },
    {
      company: "ACM@UCR",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/acm-3oGZqkHG434SdgiOHw7ZPWodHnoBBG.jpeg",
      position: "Software Developer",
      type: "Part-time",
      duration: "Mar 2025 - Jun 2025",
      location: "Riverside, California, United States",
      remote: false,
      description: [
        "Contributed to building an interactive website for the UCR 3D Club. Developed frontend and backend of website.",
        "Integrated Instagram Graph API to dynamically showcase club media.",
      ],
      skills: [
        "React.js",
        "Node.js",
        "JavaScript",
        "TypeScript",
        "Full-Stack Development",
        "Instagram Graph API",
        "REST APIs",
        "Frontend Development",
        "Backend Development",
      ],
    },
    {
      company: "Jio Platforms Limited",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/jioplatforms_logo-I9xjJkGm9akkhyjJNdntWqbwSqvKc4.jpeg",
      position: "Software Development Engineer",
      type: "Full-time",
      duration: "Dec 2023 - Jul 2024",
      location: "Mumbai, India",
      remote: false,
      description: [
        "Built frontend and backend features for AJIO's e-commerce flows (search, PDP, cart, checkout) to improve speed, reliability, and checkout success.",
        "Built an internal GPT-4o powered HR chatbot for employees (policies, PTO, benefits, onboarding, ticket routing) that reduced HR queries by ~40–50%, reducing HR manual workloads and sped up responses.",
        "Developed and optimized UI components in React for Jio Tira fashion e-commerce website.",
        "Integrated Jio Pay API for secure payment processing, enhancing user trust and payment reliability.",
        "Developed APIs with Node.js and Express, along with a React-based admin portal for managing brands, products, and user roles.",
        "Implemented a centralized catalog system with MongoDB, enhancing data analysis and decision-making.",
        "Developed both the frontend and backend for key features like dynamic form generation, real-time validation, and interactive dashboards, which increased operational efficiency by 30%.",
      ],
      skills: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "SQL",
        "PostgreSQL",
        "Material UI",
        "Redux",
        "JavaScript",
        "TypeScript",
        "GPT-4o",
        "LLM",
        "REST APIs",
        "Payment Gateway Integration",
        "E-commerce",
        "Full-Stack Development",
        "Database Design",
      ],
    },
    {
      company: "Maharashtra Metro Rail Corporation Limited",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/metro-1iDkYPfZl9ijC91E6sNHlC1vbH4cWC.jpeg",
      position: "Software Development Engineer Intern",
      type: "Internship",
      duration: "Jul 2023 - Nov 2023",
      location: "Pune, India",
      remote: false,
      description: [
        "Developed and integrated a QR code-based ticketing system for a smartphone passenger app, enabling secure and efficient access for Pune Metro users.",
        "Designed RESTful APIs for secure communication between the ticketing system and backend databases, ensuring reliable data flow and transaction security.",
        "Utilized both MySQL (relational) and MongoDB (NoSQL) databases to handle robust data storage and management needs, enhancing system reliability.",
        "Integrated various payment gateways to support multiple payment options, facilitating smooth and flexible transactions for users.",
      ],
      skills: [
        "RESTful APIs",
        "MySQL",
        "MongoDB",
        "Payment Gateway APIs",
        "QR Code Integration",
        "Node.js",
        "JavaScript",
        "Database Design",
        "Backend Development",
        "API Development",
      ],
    },
    {
      company: "Avalon Hacks",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Avalon%20Hacks-Pqs7vK9Rs7sbpxzjJYu5dWRQNvzuYR.jpeg",
      position: "Co-Director and Full Stack Web Developer",
      type: "Volunteer",
      duration: "Jul 2022 - Jul 2023",
      location: "Remote",
      remote: true,
      description: [
        "Co-directed and developed the official website for Avalon Hacks, a community-driven hackathon.",
        "Implemented frontend and backend features using React.js and Node.js.",
        "Managed team coordination and project timelines to ensure successful event execution.",
      ],
      skills: [
        "React.js",
        "Node.js",
        "JavaScript",
        "Full-Stack Development",
        "Team Leadership",
        "Project Management",
        "Frontend Development",
        "Backend Development",
      ],
    },
    {
      company: "Team Solarium",
      logo: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/team_solarium_logo-IxJw6xazNH6QOFhU1J7LUM1IKswLGZ.jpeg",
      position: "Team Lead and Full Stack Developer",
      type: "Project",
      duration: "Jan 2021 - Feb 2022",
      location: "Pune, India",
      remote: false,
      description: [
        "Led a team of 15 members to develop an autonomous solar-electric vehicle.",
        "Developed lane detection system using TensorFlow and OpenCV for autonomous navigation.",
        "Integrated IoT sensors and AI algorithms on IBM Cloud for real-time data processing.",
        "Won 1st place at RSTE Saur Urja Vehicle Challenge Season 5.0 at national level.",
        "Project was featured in EVreporter e-magazine and raised 1.2 lacs INR in funding.",
      ],
      skills: [
        "Python",
        "TensorFlow",
        "OpenCV",
        "Computer Vision",
        "IoT",
        "IBM Cloud",
        "Machine Learning",
        "Autonomous Systems",
        "Team Leadership",
        "Project Management",
      ],
    },
  ]

  return (
    <section id="experience" className="py-16 md:py-24 bg-muted/50">
      <div className="container px-4 md:px-6">
        <motion.div
          className="flex flex-col items-center justify-center space-y-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-2">
            <Badge variant="outline" className="px-3 py-1">
              Experience
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Work Experience</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My professional journey and contributions to various organizations.
            </p>
          </div>
        </motion.div>
        <div className="mx-auto max-w-4xl space-y-8 py-12">
          {experiences.map((experience, index) => (
            <motion.div
              key={`${experience.company}-${experience.position}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative h-16 w-16 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={experience.logo || "/placeholder.svg"}
                        alt={`${experience.company} logo`}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                        <div>
                          <h3 className="text-xl font-bold">{experience.position}</h3>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Building2 className="h-4 w-4" />
                            <span className="font-medium">{experience.company}</span>
                          </div>
                        </div>
                        <Badge variant="secondary" className="w-fit">
                          {experience.type}
                        </Badge>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{experience.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>
                            {experience.location}
                            {experience.remote && " • Remote"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {experience.description.map((item, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1.5">•</span>
                        <span className="flex-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {experience.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
