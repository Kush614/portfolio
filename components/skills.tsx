"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Skills() {
  const skillCategories = [
    {
      id: "languages",
      label: "Languages",
      skills: ["Python", "Java", "JavaScript", "TypeScript", "C/C++", "SQL", "HTML/CSS", "Cypher"],
    },
    {
      id: "frameworks",
      label: "Frameworks & Libraries",
      skills: [
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "Flask",
        "Fast API",
        "Django",
        "Spring Boot",
        "Material-UI",
        "Redux",
        "React Bootstrap",
        "TailwindCSS",
        "Streamlit",
      ],
    },
    {
      id: "ai-ml",
      label: "AI/ML & Data Science",
      skills: [
        "PyTorch",
        "TensorFlow",
        "Keras",
        "Scikit-learn",
        "Hugging Face",
        "LangChain",
        "OpenCV",
        "Pandas",
        "NumPy",
        "BERT",
        "Transformers",
        "Computer Vision",
        "NLP",
        "Deep Learning",
        "Machine Learning",
        "Neural Networks",
        "RAG",
        "LLM",
      ],
    },
    {
      id: "databases",
      label: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "NoSQL", "FAISS", "Neo4j"],
    },
    {
      id: "tools",
      label: "DevOps & Tools",
      skills: [
        "Docker",
        "Git",
        "GitHub",
        "W&B",
        "gRPC",
        "WebSockets",
        "WebRTC",
        "FFmpeg",
        "REST APIs",
        "GraphQL",
        "Kafka",
        "Socket.IO",
      ],
    },
    {
      id: "cloud",
      label: "Cloud & APIs",
      skills: [
        "Google Cloud Platform",
        "IBM Cloud",
        "AWS",
        "Gemini API",
        "GPT-4",
        "OpenAI API",
        "SerpAPI",
        "Instagram Graph API",
        "Payment Gateway APIs",
        "PubMed API",
      ],
    },
    {
      id: "specialized",
      label: "Specialized Tech",
      skills: [
        "Model Context Protocol",
        "Diffusers",
        "AnimateDiff",
        "ControlNet",
        "MONAI",
        "EasyOCR",
        "IoT",
        "Auth0",
        "Electron",
        "HLS",
        "Multi-Agent Systems",
        "Healthcare AI",
        "E-commerce",
      ],
    },
  ]

  const handleSkillClick = (skill: string) => {
    window.open(`https://www.google.com/search?q=${skill}+programming`, "_blank")
  }

  return (
    <section id="skills" className="py-16 md:py-24 bg-muted/50">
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
              Skills
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Technical Skills</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              My technical expertise and proficiencies.
            </p>
          </div>
        </motion.div>
        <div className="mx-auto max-w-5xl py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Tabs defaultValue="languages" className="w-full">
              <div className="overflow-x-auto pb-2 scrollbar-hide">
                <TabsList className="inline-flex w-full min-w-max h-auto flex-wrap md:flex-nowrap justify-start md:justify-center gap-2 p-2 bg-muted rounded-lg">
                  {skillCategories.map((category) => (
                    <TabsTrigger
                      key={category.id}
                      value={category.id}
                      className="whitespace-nowrap px-4 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all duration-300 hover:bg-muted-foreground/10 rounded-md"
                    >
                      {category.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </div>
              {skillCategories.map((category) => (
                <TabsContent key={category.id} value={category.id} className="mt-6">
                  <Card className="hover:shadow-md transition-all duration-300 border-primary/20">
                    <CardContent className="p-6">
                      <div className="flex flex-wrap gap-3">
                        {category.skills.map((skill) => (
                          <motion.div
                            key={skill}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            whileHover={{ scale: 1.1 }}
                            onClick={() => handleSkillClick(skill)}
                          >
                            <Badge className="px-3 py-1.5 text-sm cursor-pointer hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-sm">
                              {skill}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
