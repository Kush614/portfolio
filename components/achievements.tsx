"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function Achievements() {
  const achievements = [
    {
      title: "Top 10 (#7), Durable Intelligence x Anthropic x Microsoft Hackathon: Fiberglass",
      description:
        "With Ayush Ojha, built Fiberglass, an agent swarm that ran an orbital solar, compute and shipyard business in a real-physics simulation of the inner solar system. It lost two stations to collisions, rebuilt, and closed 49 contracts, more than any other team. Includes a telemetry ledger, market filters, flight go/no-go gates and a credential-free replay with tests.",
      date: "Dec 2026",
      link: "https://github.com/Kush614/Fiberglass",
    },
    {
      title: "Won 1Password x Grok Bot Santa's Agenthon: Keyring",
      description:
        "Built Keyring, a control tower for AI agents: 20 real agents, each with its own read-only 1Password service account scoped to its own vaults. Grok plans the work and only ever sees secret names, never values; Grok Bot runs the factory by chat through an 11-tool MCP server. In chaos mode, prompt-injected agents are refused by 1Password or scrubbed by an egress guard, so secrets leaked stays at 0, and a one-click kill switch revokes an agent's service account and reinstates it with a fresh one.",
      date: "Dec 2026",
      link: "https://github.com/Kush614/keyring-agents",
      featured: true,
    },
    {
      title: "Won JetBrains x OpenAI Codex IDE Hackathon at SHACK15 SF",
      description:
        "Won the JetBrains x OpenAI Codex IDE Hackathon at SHACK15 in San Francisco for building Mesh Code -- a real-time context mesh for AI coding agents. An MCP server that shares context across sessions, users, agents, and providers. Codex in your IDE, Claude in another window, a teammate in a different city, all reading and writing into the same live context graph. Uses Supabase Realtime for instant pub/sub, Bkey for scoped auth, and JetBrains plugin integration. Cross-user sync was the hard part -- watching the first cross-user update flow in front of the judges was the run of the weekend. Published on npm as mesh-code-mcp.",
      date: "2025",
      link: "https://www.npmjs.com/package/mesh-code-mcp",
      featured: true,
    },
    {
      title: "Won Snowflake x Anthropic Hackathon: RecallOps",
      description:
        "Built RecallOps, an agent that reads dense FDA recall notices and extracts structured facts with quoted evidence (no claim without a citation), finds every affected record in Snowflake, waits for human approval, and audit-logs every action. Tested on 1,999 real FDA notices.",
      date: "2026",
      link: "https://github.com/Kush614/recallops",
      featured: true,
    },
    {
      title: "Won 1st Place & Best Use of Fetch.ai at Meta Muse (AI Engineer Code Summit): LAZARUS Studio",
      description:
        "Built LAZARUS Studio on SubQ and Fetch.ai: one sentence becomes a paid AI business agent on Agentverse with its own wallet, which delivers SHA-256-verified files, gets paid on-chain, and trades with other agents (34 businesses, 110 tests).",
      date: "2026",
      link: "https://github.com/Kush614/Lazarus",
      featured: true,
    },
    {
      title: "Won 1st Place (Solo) at Stanford x XTrace Hackathon: Throughline",
      description:
        "Won 1st place solo at the Stanford x XTrace hackathon with Throughline.",
      date: "2026",
      link: "https://github.com/Kush614",
      featured: true,
    },
    {
      title: "Won 1st Place (Solo) at Eazo Hackathon: SnapHub",
      description:
        "Won 1st place solo at the Eazo hackathon with SnapHub.",
      date: "2026",
      link: "https://github.com/Kush614",
      featured: true,
    },
    {
      title: "Won UC Berkeley Hackathon: ImpactLens",
      description:
        "Won at UC Berkeley with ImpactLens.",
      date: "2026",
      link: "https://github.com/Kush614",
      featured: true,
    },
    {
      title: "Won Scalekit x Apify Hackathon: Right Hand AI",
      description:
        "Won the Scalekit x Apify hackathon with Right Hand AI.",
      date: "2026",
      link: "https://github.com/Kush614",
      featured: true,
    },
    {
      title: "Won Hackathon at GitHub HQ: Qodo",
      description:
        "Won at GitHub HQ with a project built on Qodo.",
      date: "2026",
      link: "https://github.com/Kush614",
      featured: false,
    },
    {
      title: "Won Best Akamai + Magnific (Solo): Ad-in-a-Box",
      description:
        "Won Best Akamai + Magnific solo with Ad-in-a-Box.",
      date: "2026",
      link: "https://github.com/Kush614",
      featured: false,
    },
    {
      title: "3rd Place at Haunted Hacks at Y Combinator: Issekaied - The Dead Remember",
      description:
        "A multiplayer browser game with stateful AI agents that remember players, built in one day and played live by real users.",
      date: "2026",
      link: "https://github.com/Kush614",
      featured: false,
    },
    {
      title: "Won Best Use of Ghost DB (TigerData) at Ship to Prod - Agentic Engineering Hackathon at AWS Loft",
      description:
        "Won Best Use of Ghost DB of TigerData at the Ship to Prod - Agentic Engineering Hackathon at AWS Loft for building Verity Oracle -- the verifiability layer prediction markets deserve. A five-agent tournament that imports market signals, collects evidence via TinyFish web browsing, normalizes with Nexla Express, runs a Resolver to propose verdicts, then runs an adversarial Challenger to contradict before finalization. Ghost stores the warm evidence ledger with citation chains. Publishes machine-verifiable cited.md artifacts with timestamps, confidence scores, challenge history, Chainguard image provenance, and sha256 tamper-evident hashes.",
      date: "2025",
      link: "https://devpost.com/software/oracle-govtlr?ref_content=my-projects-tab&ref_feature=my_projects",
      featured: true,
    },
    {
      title: "Won Marketing Agents Hackathon at Entrepreneurs First SF",
      description:
        "Won the Marketing Agents Hackathon at Entrepreneurs First SF for building Shadow Launch -- a wind tunnel for product launches. The system reads your site like a market analyst, discovers real competitors, scrapes positioning data across web/social/reviews, generates campaign angles and content calendars, then stress-tests everything against a synthetic buyer panel (Champion, Economic Buyer, Technical Blocker, Skeptic) who debate, score, and log dissent. Built with Apify for multi-actor scraping, Minds AI for persona deliberation, Kalibr for model routing/telemetry, and OpenAI for generation. Built in 5 hours.",
      date: "2025",
      link: "https://github.com/ayushozha/shadow-launch",
      featured: true,
    },
    {
      title: "Won MultiModel Hackathon with Beta Fund",
      description:
        "Won the MultiModel Hackathon for building CollabCast -- an AI agent that turns a texted brief into a claim-verified, creator-voiced commercial in four platform-ready formats, all delivered over iMessage. Features Claude for brief parsing, IonRouter vision for product photos, FTC-style claim verification via Serper + LLM-judge, YouTube API creator discovery, ByteDance Seedance 2.0 video generation, and full voice pipeline (Voxtral, Orpheus, Dia-1.6b voice cloning). Cost: ~$1.60 per commercial vs $15K+ traditional -- 4 orders of magnitude cheaper, 1000x faster.",
      date: "2025",
      link: "https://github.com/Kush614/collabcast",
      featured: true,
    },
    {
      title: "Won 1st Place Overall at OpenClaw Hack Day",
      description:
        "Won 1st Place Overall at the OpenClaw Hack Day (sponsored by Redis and Civic) for building ClawIntel -- an AI Sales Battle Card Platform. Also won Best Use of Redis (Mac Minis, Redis Hoodies, 10k Redis Cloud credits) for the Redis-backed semantic memory layer with sub-100ms caching, plus 3rd Place by Civic (AirTag, 1 month Nexus credits) for JWKS-based JWT verification and RBAC. Features a parallel five-actor Apify scraping pipeline, Contextual AI grounded retrieval, and an interactive 3D dashboard with React 19 and Three.js.",
      date: "2025",
      link: "https://github.com/Kush614/ClawIntel",
      featured: true,
    },
    {
      title: "Won 1st Best Demo at OpenClaw Hack Night (St Patrick's Day)",
      description:
        "Won 1st Best Demo and Best Project at the OpenClaw Hack Night (St Patrick's Day edition) for building AgentTrace -- an automated security scanner and auto-remediation tool for AI coding agents. The system provisions live OpenClaw agents in Blaxel sandboxes, attacks with 10 security scenarios across 6 threat categories, scores using Claude Sonnet as LLM-as-a-judge, auto-patches vulnerabilities, and re-scans to verify fixes. Delivers measurable security posture improvement with full Opik observability.",
      date: "2025",
      link: "https://github.com/Kush614/AgentTrace",
      featured: true,
    },
    {
      title: "Won 1st Place & Best Global Submission at Nevermined Autonomous Business Hackathon",
      description:
        "Won overall 1st Place and Best Global Submission at the Nevermined Autonomous Business Hackathon for building Intel Marketplace -- an AI-powered intelligence marketplace that autonomously buys and sells real-time geopolitical, financial, aviation, maritime, and cyber threat intelligence using the Nevermined x402 payment protocol. The system discovers intelligence providers via the Nevermined discovery API, purchases insights from other AI agents, enriches the data, and serves paying customers 24/7 through a live command-center dashboard with 20+ real-time intelligence streams. All payments settle on-chain with blockchain transaction receipts.",
      date: "2025",
      link: "https://lnkd.in/geXMquag",
      featured: true,
    },
    {
      title: "Won Enterprise Agents Hackathon by Musa Capital x Microsoft Azure",
      description:
        "Won the Enterprise Agents Hackathon by Musa Capital and Microsoft Azure for building VendorGuard AI -- a multi-agent autonomous risk intelligence system that evaluates vendor compliance across 73+ regulatory checkpoints (GDPR, CCPA, ISO 27001, NIS2, EU AI Act, DPDP) in minutes instead of weeks. Built with Azure AI Foundry, GPT-4o, Azure AI Vision for document ingestion, and Prompt Flow for workflow orchestration. Features composite risk scoring, human escalation, and audit-ready reports with full reasoning transparency.",
      date: "2025",
      link: "https://lnkd.in/gzmuEGj3",
      featured: true,
    },
    {
      title: "Won Wordware (YC S24) Hack Night with OpenClaw",
      description:
        "Won the Wordware (YC S24) Hack Night with OpenClaw and OpenAI Codex for building Mission Control -- an OpenClaw plugin that serves a full browser dashboard from the gateway with a live action feed, an approval rail for risky actions, and a Slack setup wizard. Built with CopilotKit AG-UI layer in 5 hours. Recognized by Mark Fogle, Principal Software Engineer at SAP Labs, who praised the project as 'truly innovative' for using his clawg-ui plugin as part of the 'human in the loop' flow for OpenClaw.",
      date: "2025",
      link: "https://www.linkedin.com/posts/markfogle_openclaw-agenticai-hackathon-activity-7432052741851709440-NPQF?utm_source=share&utm_medium=member_desktop&rcm=ACoAAC3fbtQB4rrQT2lG73WgXxHRVxTzBV2xwWk",
      featured: true,
    },
    {
      title: "Won OpenClaw Hackathon at Frontier Tower SF",
      description:
        "Won the OpenClaw hackathon sponsored by OpenRouter and Cline at Frontier Tower, San Francisco, for building ClawGuard -- a security-first filtering server that sits between external inputs and LLM agents, preventing prompt injection, secret exfiltration, and malicious content. Features real-time email ingestion via GCP Pub/Sub, deterministic sanitization pipeline detecting 10+ injection patterns, and a live dashboard with color-coded risk highlighting.",
      date: "2025",
      link: "https://github.com/maxxie114/ClawGuard",
      featured: true,
    },
    {
      title: "3rd Place at Better Hack at Y Combinator",
      description:
        "Won 3rd place at Better Hack hackathon hosted at Y Combinator (organized by Better Auth) for building Binder -- a native macOS app that reimagines Spotlight as an AI-powered personal search engine. Built with SwiftUI, FastAPI, MLX embeddings on Apple Silicon, Claude for RAG-powered answers, Neon Serverless Postgres for analytics, and Tavily for web search. Private-first design with all indexing happening locally on-device. Built in a single day.",
      date: "2025",
      link: "https://hackhq.io/events/BvvprkxKXz/submission/KzB3C6iHKM",
      featured: true,
    },
    {
      title: "Winner Best Use of You.com APIs at Intercom Hackathon",
      description:
        "Won the Best Use of You.com APIs award at the Intercom-hosted hackathon in San Francisco for building Litmus -- a transparent AI agent evaluation platform (Glassdoor for AI Agents). The platform lets users run live benchmarks powered by Gemini, voice evaluations via Pica, real-time web intelligence testing using You.com APIs, tool verification, and community reviews -- helping make informed decisions about AI agents.",
      date: "2025",
      link: "https://devpost.com/software/litmus-cv5j2d",
      featured: true,
    },
    {
      title: "Won Best use of Daily/Pipecat at WeaveHacks 3",
      description:
        "Won $25k in Pipecat platform credits at WeaveHacks 3 (hosted by Weights & Biases) for building ZeroMe -- a persistent desktop-native voice agent with ambient companion using Gemini Live for native speech-to-speech, Daily WebRTC transport, and Pipecat pipeline orchestration. Competed among 180+ builders in San Francisco.",
      date: "2025",
      link: "https://github.com/Kush614/zero_me",
      featured: true,
    },
    {
      title: "Mentor & Judge at HackMIT 2025",
      description:
        "Served as a mentor and judge at HackMIT 2025, Massachusetts Institute of Technology. Met incredible student builders tackling real problems across AI, health, and sustainability. Provided guidance on AI/ML projects, full-stack development, and helped evaluate innovative solutions from talented student teams.",
      date: "Jan 2025",
      link: "https://www.linkedin.com/posts/kush-ise_hackmit-mit-hackathon-activity-7381825987631730688-4vXu?utm_source=share&utm_medium=member_desktop",
      featured: true,
    },
    {
      title: "Recognition from IntraIntel.AI CEO",
      description:
        'Recognized by Dev Roy, CEO of IntraIntel.AI, for outstanding performance as a Computer Science intern. Highlighted for "solving tough problems, shipping code, and bringing fresh ideas that made an impact from day one." Recommended for software engineering and full-stack development roles as being "smart, driven, collaborative, and ready to make an impact."',
      date: "Sep 2024",
      link: "https://www.linkedin.com/posts/activity-7363178840547807233-gKeB?utm_source=share&utm_medium=member_desktop",
      featured: true,
    },
    {
      title: "Finalist in India's National Toy-Hackathon Grand Finale",
      description:
        "Created 'Anantha' app with Flutter and Firebase for sharing audio content like folksongs and podcasts to promote creative expression.",
      date: "Jun 2021",
      link: "https://drive.google.com/file/d/11F7Mp4WLbpwewqSsru6HinF9ccXGdSYZ/view",
      featured: false,
    },
    {
      title: "1st Place RSTE Saur Urja Vehicle Challenge Season 5.0",
      description:
        "Developed an Advanced Driver Assistance System with lane detection using TensorFlow, real-time IoT and AI integration on IBM Cloud, and dynamic path planning (A*, Dijkstra) for autonomous navigation in a solar electric vehicle for 1000 mi.",
      date: "Feb 2022",
      link: "https://drive.google.com/file/d/1rPtIqovfSCsfcFn0L03yzY4ojiZeazp3/view",
      featured: false,
    },
    {
      title: "Published Research Paper",
      description:
        '"Tree Counting and Detection Automation using CNN," achieving 98% accuracy in automating tree counting and tracking from satellite images for agricultural use.',
      date: "May 2023",
      link: "https://www.ijert.org/tree-counting-and-detection-automation-using-cnn-2",
      featured: false,
    },
  ]

  return (
    <section id="achievements" className="py-16 md:py-24">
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
              Achievements
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Accomplishments</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Notable achievements and recognition in my career.
            </p>
          </div>
        </motion.div>
        <div className="mx-auto max-w-3xl space-y-8 py-12">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="transition-all duration-300"
            >
              <Link href={achievement.link} target="_blank" rel="noreferrer" className="block">
                <Card
                  className={`hover:shadow-lg transition-all duration-300 cursor-pointer ${
                    achievement.featured
                      ? "border-primary/50 bg-gradient-to-br from-primary/5 to-primary/10"
                      : "hover:border-primary/50"
                  }`}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1">
                        <Award
                          className={`h-5 w-5 flex-shrink-0 ${achievement.featured ? "text-primary" : "text-primary"}`}
                        />
                        <CardTitle
                          className={`text-lg group-hover:text-primary transition-colors duration-300 ${
                            achievement.featured ? "text-primary" : ""
                          }`}
                        >
                          {achievement.title}
                        </CardTitle>
                      </div>
                      {achievement.featured && (
                        <Badge variant="default" className="ml-2 flex-shrink-0">
                          Recent
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{achievement.date}</p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm">{achievement.description}</p>
                    <div className="mt-4">
                      <span className="inline-flex items-center text-sm text-primary hover:underline">
                        View More <ExternalLink className="ml-1 h-3 w-3 animate-pulse" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
