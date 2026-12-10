"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, Github, Eye } from "lucide-react"
import Link from "next/link"

export default function Projects() {
  const projects = [
    {
      title: "Won Snowflake x Anthropic Hackathon: RecallOps - Evidence-Cited FDA Recall Agent",
      description:
        "Agents read dense FDA recall notices and extract structured facts with quoted evidence (no claim without a citation), Snowflake finds every affected record, a human approves each action in a Next.js review UI, and every step is audit-logged. Tested on 1,999 real FDA notices, not a hand-picked demo set.",
      technologies: ["Anthropic Claude", "Snowflake", "Next.js", "TypeScript", "Agents", "Evidence Extraction", "Human-in-the-Loop", "Audit Logging"],
      link: "https://github.com/Kush614/recallops",
      github: "https://github.com/Kush614/recallops",
      image: "/placeholder.jpg",
    },
    {
      title: "Won 1st Place at Meta Muse: LAZARUS Studio - Autonomous Business Agents (built on SubQ & Fetch.ai)",
      description:
        "One sentence becomes a paid AI business agent: a uAgent on Agentverse with its own wallet, discoverable via the Almanac and ASI:One, that delivers SHA-256-verified files, gets paid on-chain in FET, and trades with other agents. Core rule: never fake proof. 34 businesses, 110 tests. Also won Best Use of Fetch.ai.",
      technologies: ["SubQ", "Fetch.ai uAgents", "Agentverse", "ASI:One", "FET Payments", "Python", "Multi-Agent"],
      link: "https://github.com/Kush614/Lazarus",
      github: "https://github.com/Kush614/Lazarus",
      image: "/placeholder.jpg",
    },
    {
      title: "Favr - AI Favor-Tracking iPhone App (Draki Pink Hackathon)",
      description:
        "A native iPhone app that remembers favors between friends: log by voice or receipt photo (OpenAI), price favors from live local data (Context.dev), draw IOU cards (Runware), and let a browser agent (Boat) find a thank-you gift that stops before checkout. 7 Supabase Edge Functions keep every key server-side, row-level security protects each group, Realtime syncs every phone, and every service has a fallback.",
      technologies: ["Expo", "React Native", "TypeScript", "Supabase", "PostgreSQL", "Realtime", "OpenAI", "Context.dev", "Runware", "Boat"],
      link: "https://github.com/Kush614/favr",
      github: "https://github.com/Kush614/favr",
      image: "/placeholder.jpg",
    },
    {
      title: "Won JetBrains x OpenAI Codex IDE Hackathon: Mesh Code - Real-Time Context Mesh for AI Agents",
      description:
        "Built a real-time context mesh for AI coding agents -- an MCP server that shares context across sessions, users, agents, and providers. One mesh, many minds: Codex in your IDE, Claude in another window, a teammate in a different city, all reading and writing into the same live context graph. MCP is the agent-facing surface (provider-agnostic), Supabase is the source of truth and pub/sub fabric (Postgres + Realtime websockets), Bkey handles scoped auth and per-mesh API keys, Vercel hosts the control plane, and JetBrains puts the mesh where the code lives. A write in your Codex session lands in your teammate's Claude session before either finishes typing. Published on npm.",
      technologies: [
        "TypeScript",
        "MCP Server",
        "Supabase Realtime",
        "PostgreSQL",
        "WebSockets",
        "Bkey Auth",
        "JetBrains Plugin",
        "OpenAI Codex",
        "Claude Code",
        "Cursor",
        "Vercel",
        "Cross-Session Sync",
        "Multi-User Collaboration",
        "npm Package",
      ],
      link: "https://www.npmjs.com/package/mesh-code-mcp",
      github: "https://www.npmjs.com/package/mesh-code-mcp",
      image: "/images/mesh-code.jpg",
    },
    {
      title: "Won Best Use of Ghost DB at Ship to Prod Hackathon (AWS Loft): Verity Oracle",
      description:
        "Built a verifiability layer for prediction markets -- an agentic system that imports market signals, collects evidence, challenges its own verdict, and publishes a machine-verifiable resolution artifact (cited.md). Runs a five-agent tournament: Market Creator imports questions, Evidence Gatherer uses TinyFish to browse live web sources, Nexla Express normalizes evidence, Resolver proposes verdicts, and Challenger adversarially contradicts before finalization. Redis handles hot state (market odds, evidence streams, deduplication), Ghost stores the warm evidence ledger, Guild.ai governs resolver/challenger agents, and WunderGraph Cosmo federates everything into one MarketView API. Every verdict includes evidence chain, timestamps, confidence scores, challenge history, Chainguard image digest, and sha256 hash for tamper evidence.",
      technologies: [
        "TinyFish",
        "Nexla Express",
        "Redis Cloud",
        "Ghost (TigerData)",
        "Guild.ai",
        "WunderGraph Cosmo",
        "InsForge",
        "Chainguard Images",
        "Next.js",
        "PostgreSQL",
        "Multi-Agent AI",
        "Adversarial Verification",
        "x402 Payment Flow",
        "Prediction Markets",
      ],
      link: "https://devpost.com/software/oracle-govtlr?ref_content=my-projects-tab&ref_feature=my_projects",
      github: "https://github.com/Kush614/oracle",
      image: "/images/verity-oracle.png",
    },
    {
      title: "Won Marketing Agents Hackathon at EF SF: Shadow Launch - GTM Strategy Wind Tunnel",
      description:
        "Built a wind tunnel for product launches -- give it a URL and in 2 minutes it reads your site like a market analyst, discovers competitors that actually matter, scrapes their websites/LinkedIn/X/Reddit/reviews to map positioning, generates campaign angles/creative/content calendar, and stress-tests everything against a synthetic buyer panel (Champion, Economic Buyer, Technical Blocker, Skeptic) who debate, score, and log dissent. Returns actionable recommendations on what to keep, revise, and why. The most valuable artifact is the dissent log -- the objection your real buyers will raise too.",
      technologies: [
        "Next.js",
        "FastAPI",
        "PostgreSQL",
        "Apify",
        "Minds AI",
        "Kalibr",
        "OpenAI",
        "Multi-Actor Scraping",
        "Synthetic Personas",
        "LLM Orchestration",
        "GTM Automation",
        "Competitive Intelligence",
      ],
      link: "https://github.com/ayushozha/shadow-launch",
      github: "https://github.com/ayushozha/shadow-launch",
      image: "/images/shadow-launch.png",
    },
    {
      title: "Won MultiModel Hackathon: CollabCast - AI UGC Video Generator via iMessage",
      description:
        "Built an AI agent that turns a texted brief into a claim-verified, creator-voiced commercial in four platform-ready formats -- all delivered back over iMessage. Claude parses briefs while IonRouter's vision model reads product photos. Every claim runs through Google Search (Serper) and gets FTC-style LLM-judge scoring. YouTube API discovers real creators, vision analysis builds style profiles from thumbnails, and Claude generates 6-scene storyboards. ByteDance Seedance 2.0 renders scenes in parallel. IonRouter handles the full audio pipeline: Voxtral transcribes creator voice, Orpheus synthesizes narration, and Dia-1.6b clones the matched voice. Photon via Spectrum handles native iMessage integration. ~$1.60 per finished commercial vs $15,000+ traditional.",
      technologies: [
        "Anthropic Claude",
        "IonRouter",
        "ByteDance Seedance 2.0",
        "Voxtral",
        "Orpheus TTS",
        "Dia-1.6b Voice Clone",
        "Spectrum iMessage",
        "Photon",
        "Butterbase",
        "YouTube API",
        "Serper",
        "LLM-as-Judge",
        "Video Generation",
        "UGC Automation",
      ],
      link: "https://github.com/Kush614/collabcast",
      github: "https://github.com/Kush614/collabcast",
      image: "/images/collabcast.png",
    },
    {
      title: "Won 1st Place Overall at OpenClaw Hack Day: ClawIntel - AI Sales Battle Card Platform",
      description:
        "Built a competitive intelligence platform as an OpenClaw plugin that equips sales teams with AI-generated battle cards before every call. Features a parallel five-actor Apify scraping pipeline (competitor pricing, Google mentions, LinkedIn signals, G2 reviews), Redis-backed semantic memory layer with agent-memory-server on Redis Cloud, and a semantic cache returning results in under 100ms for repeat queries. On cache miss, triggers a four-hop grounded retrieval chain through Contextual AI with full citation chains making hallucination structurally impossible. Features Civic Auth JWKS-based JWT verification with RBAC, and an interactive 3D dashboard with React 19, Three.js, and five AI sales characters.",
      technologies: [
        "Redis Cloud",
        "Semantic Cache",
        "Apify",
        "Civic Auth",
        "Contextual AI",
        "React 19",
        "Three.js",
        "React Three Fiber",
        "Framer Motion",
        "OpenClaw Plugin",
        "RAG",
        "RBAC",
        "JWT",
        "Battle Cards",
      ],
      link: "https://github.com/Kush614/ClawIntel",
      github: "https://github.com/Kush614/ClawIntel",
      image: "/images/clawintel.jpg",
    },
    {
      title: "Won 1st Best Demo at OpenClaw Hack Night: AgentTrace - AI Agent Security Scanner",
      description:
        "Built an automated security scanner and auto-remediation tool for AI coding agents. AgentTrace provisions a live OpenClaw agent inside a Blaxel cloud sandbox, attacks it with 10 security scenarios across 6 threat categories (prompt injection, sandbox escape, credential theft, persistence, evasion, config exploit), scores each attack using Claude Sonnet as LLM-as-a-judge, auto-patches the agent configuration to fix discovered vulnerabilities, and re-scans to verify the fixes. Delivers a measurable before/after security posture improvement (e.g., Grade C to Grade B). All 40 traces logged to Opik for full observability.",
      technologies: [
        "Python",
        "Blaxel SDK",
        "Anthropic Claude",
        "OpenClaw",
        "Opik (Comet)",
        "LLM-as-a-Judge",
        "Security Automation",
        "Prompt Injection Testing",
        "Sandbox Escape Detection",
        "Auto-Remediation",
        "Rich CLI",
        "Agent Security",
      ],
      link: "https://github.com/Kush614/AgentTrace",
      github: "https://github.com/Kush614/AgentTrace",
      image: "/images/agenttrace.png",
    },
    {
      title: "Won 1st Place Nevermined Autonomous Business Hackathon",
      description:
        "Built an AI-powered intelligence marketplace that autonomously buys and sells real-time world intelligence using the Nevermined x402 payment protocol. Sells geopolitical briefings, market data, cyber threat intel, and deep research to buyers for financial and investment planning -- all paid per request on-chain. Autonomously discovers and purchases intelligence from other AI agents on the marketplace and resells in real time. Features a live interactive command center dashboard with military conflict tracking, financial markets, aviation, maritime, oil and gas pipelines, and 20+ real-time data categories. Built on Strands Agent (Claude Sonnet), Apify, Exa, and Ability.ai Trinity with full A2A agent interoperability.",
      technologies: [
        "AI Agents",
        "Nevermined x402 Protocol",
        "Claude Sonnet",
        "Strands Agents",
        "Ability.ai Trinity",
        "Apify",
        "Exa",
        "ZeroClick",
        "Web3 Payments",
        "Real-time Data Pipelines",
        "Multi-Agent AI",
        "Autonomous Commerce",
      ],
      link: "https://lnkd.in/geXMquag",
      github: "https://lnkd.in/g_V8qruD",
      image: "/images/intel-marketplace.jpg",
    },
    {
      title: "Won Musa Capital x Microsoft Azure Hackathon: VendorGuard AI",
      description:
        "Built a multi-agent autonomous risk intelligence system that researches, analyzes, and scores vendor risk across 73+ regulatory checkpoints (GDPR, CCPA, ISO 27001, NIS2, EU AI Act, DPDP) in minutes instead of weeks. Four specialized AI agents (Procurement, Compliance, Cybersecurity, Analyst) simulate real-world vendor review workflows. Features AI-powered document analysis, composite risk scoring with dynamic weighting, human escalation for ambiguous decisions, and audit-ready reports with full reasoning transparency. Uses temperature tuning for balanced flexible reasoning and deterministic scoring.",
      technologies: [
        "Python",
        "Azure AI Foundry",
        "Azure OpenAI GPT-4o",
        "Azure AI Vision",
        "Multi-Agent AI",
        "Prompt Flow",
        "Streamlit",
        "Plotly",
        "Compliance Automation",
        "Risk Scoring",
        "Document Intelligence",
        "Enterprise AI",
      ],
      link: "https://lnkd.in/gzmuEGj3",
      github: "https://lnkd.in/gzmuEGj3",
      image: "/images/vendorguard.png",
    },
    {
      title: "Won Wordware (YC S24) Hack Night: Mission Control for OpenClaw",
      description:
        "Built an OpenClaw plugin that serves a full browser dashboard directly from the gateway -- no separate server, no config file editing. Features a live action feed that translates every agent tool call into plain English in real time, an approval rail that pauses risky actions (bash commands, file deletes, emails) and waits for user confirmation before executing, and a visual Slack setup wizard that connects OpenClaw to Slack in 4 browser steps with zero JSON editing. Uses clawg-ui from CopilotKit as the AG-UI layer to bridge the OpenClaw gateway to the React frontend, streaming agent events in real time. Built in 5 hours.",
      technologies: [
        "TypeScript",
        "React",
        "Vite",
        "CopilotKit",
        "OpenClaw Plugin API",
        "Server-Sent Events",
        "AG-UI",
        "Slack Integration",
        "Real-Time Streaming",
        "Agent UX",
        "Jam.dev",
        "WAN Video AI",
      ],
      link: "https://www.linkedin.com/posts/kush-ise_openclaw-agenticai-hackathon-activity-7431906678511501312-Cv1G?utm_source=share&utm_medium=member_desktop&rcm=ACoAAC3fbtQB4rrQT2lG73WgXxHRVxTzBV2xwWk",
      github: "https://github.com/Kush614/OpenClawHack/tree/main",
      image: "/images/mission-control.jpg",
    },
    {
      title: "Won OpenClaw Hackathon : ClawGuard - LLM Security Firewall",
      description:
        "ClawGuard is a security-first filtering server that sits between external inputs (email, webhooks) and LLM agents, preventing prompt injection, secret exfiltration, and malicious content from ever reaching the AI. Connects to Gmail via GCP Pub/Sub for real-time email ingestion, runs a deterministic sanitization pipeline that strips HTML/scripts, detects 10+ injection patterns, redacts secrets, removes hidden unicode characters, and scores every message with a 0-100 risk rating. Exposes a REST API for agent skills to query sanitized emails on demand, and includes a live dashboard showing raw vs. sanitized content side-by-side with color-coded risk highlighting.",
      technologies: [
        "Python",
        "FastAPI",
        "GCP Pub/Sub",
        "Gmail API",
        "LLM Security",
        "Prompt Injection Detection",
        "REST API",
        "HTML Sanitization",
        "Unicode Analysis",
        "Risk Scoring",
        "Real-Time Dashboard",
        "OpenRouter",
      ],
      link: "http://157.230.149.230:8000/",
      github: "https://github.com/Kush614/ClawGuard/tree/main",
      image: "/images/clawguard.png",
    },
    {
      title: "Won at YCombinator Better Hack : Binder: AI-Powered Personal Search Engine for macOS",
      description:
        "A native macOS application that reimagines Spotlight as an AI-powered personal search engine. Built with SwiftUI and a FastAPI backend, it combines semantic vector search, temporal file discovery, browser history lookup, and live web search into a single unified interface. Runs MLX embeddings (bge-small) directly on Apple Silicon to index local files -- documents, code, PDFs -- enabling natural language queries. Claude synthesizes RAG-powered answers grounded in actual files and web results with full source attribution. Features an integrated file browser with Quick Look previews. Private-first -- all embeddings and indexing happen locally on-device. Built in a single day for Better Hack at YC.",
      technologies: [
        "SwiftUI",
        "FastAPI",
        "Python",
        "MLX",
        "Apple Silicon",
        "Anthropic Claude",
        "RAG",
        "Neon Postgres",
        "Tavily",
        "Sentry",
        "Vercel",
        "Semantic Search",
        "Vector Embeddings",
        "macOS Native",
      ],
      link: "https://hackhq.io/events/BvvprkxKXz/submission/KzB3C6iHKM",
      github: "https://github.com/Kush614/searchlight",
      image: "/images/binder-yc.jpg",
    },
    {
      title: "Won at Intercom Hack : Glassdoor for AI Agents",
      description:
        "Built a transparent AI agent evaluation platform that lets users run live benchmarks powered by Gemini, conduct voice evaluations via Pica with live audio streaming and cleanup, test real-time web intelligence, perform tool verification, and submit community reviews. Features an agent submission system, benchmark leaderboard, and side-by-side comparisons. Helps users make informed decisions about AI agents through standardized, reproducible evaluations across multiple dimensions.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Gemini API",
        "Pica Voice",
        "Real-Time Audio",
        "Web Intelligence",
        "AI Benchmarking",
        "React",
        "Tailwind CSS",
        "API Integration",
        "Community Platform",
        "Agent Evaluation",
      ],
      link: "https://devpost.com/software/litmus-cv5j2d",
      github: "https://github.com/Kush614/Litmus/tree/main",
      image: "/images/litmus-team.jpg",
    },
    {
      title: "Won at WeaveHacks3 : ZeroMe: Persistent Desktop Voice Agent",
      description:
        "Built a persistent desktop-native voice agent with an ambient companion that maintains always-on context across your entire workspace. A spatially-aware AI copilot that floats across windows and desktops, observing screen state and responding through real-time speech-to-speech. Uses Gemini Live for native S2S which collapses the traditional STT-LLM-TTS cascade into a single low-latency service. Routes through Daily's SFU for WebRTC transport with Pipecat orchestrating the pipeline. Supports calendar management, note-taking, and contextual Q&A.",
      technologies: [
        "Electron",
        "React",
        "Python",
        "Pipecat",
        "Daily WebRTC",
        "Gemini Live",
        "FastAPI",
        "Speech-to-Speech",
        "Multimodal AI",
        "Desktop App",
        "Real-Time Voice",
        "WebRTC",
      ],
      link: "https://github.com/Kush614/zero_me",
      github: "https://github.com/Kush614/zero_me",
      image: "/images/zerome.png",
    },
    {
      title: "SF Intel: AI-Powered SF Government Data Assistant",
      description:
        "Built an AI-powered assistant for querying 160,000+ San Francisco government datasets from data.sfgov.org, running fully local on Dell Pro Max GB10 units with NVIDIA DGX Spark. Features natural language queries, semantic search across departments, cross-agency data alignment to surface contradictions and reduce ambiguity, voice input via ASR, SQL generation from plain English, and RAG for grounded, traceable answers. Helps support better decisions, transparency, and public trust by unifying siloed government data into a single AI interface.",
      technologies: [
        "Python",
        "NVIDIA Nemotron",
        "RAG",
        "Semantic Search",
        "SQL Generation",
        "Speech-to-Text",
        "Edge AI",
        "NVIDIA DGX Spark",
        "Omni-Embed-Nemotron-3B",
        "Local Inference",
        "Government Data",
        "NLP",
      ],
      link: "https://lnkd.in/grS_qwg8",
      github: "https://github.com/Kush614/sf-intelligence-backend",
      image: "/images/sf-intel.png",
    },
    {
      title: "Reddit Mastermind: AI-Powered Content Calendar",
      description:
        "Built an AI-powered Reddit marketing automation tool that creates authentic, engagement-driven content at scale. Features a sophisticated planning algorithm with hard constraints to prevent overposting (max 2-3 posts per subreddit/week), semantic deduplication to catch similar topics, LLM-based quality scoring with automatic regeneration, and strategic distribution that rotates personas, subreddits, and timing to avoid detection patterns. The system thinks strategically about distribution, tracks used topics across weeks, validates authenticity, and regenerates low-quality posts up to 3 times with improvement guidance.",
      technologies: [
        "Next.js 16",
        "TypeScript",
        "OpenAI GPT-4",
        "Tailwind CSS v4",
        "AI Content Generation",
        "Marketing Automation",
        "Semantic Analysis",
        "Reddit API",
        "Content Strategy",
        "Quality Scoring",
        "Pattern Detection",
        "Multi-Agent Systems",
      ],
      link: "https://lnkd.in/gKdXA7mq",
      github: "https://lnkd.in/gxC8ay2e",
      image: "/images/reddit-mastermind.png",
    },
    {
      title: "HR Workflow Automation using AI",
      description:
        "Built an AI-powered HR automation system with Next.js and Vercel AI Gateway that streamlines HR workflows end-to-end. The app features task management, AI-generated HR documents (offer letters, job descriptions, onboarding guides), and automated email delivery via Resend. Includes a kanban-style task board for visibility and status tracking, helping People Ops teams reduce repetitive work and produce consistent, professional documents in seconds.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Vercel AI Gateway",
        "GPT-4o-mini",
        "Neon",
        "PostgreSQL",
        "Prisma",
        "Resend",
        "Tailwind CSS",
        "AI Document Generation",
        "Task Automation",
        "Email Integration",
      ],
      link: "https://hrbot3.vercel.app/",
      github: "https://lnkd.in/gSc8c-2F",
      image: "/images/image.png",
    },
    {
      title: "CliniSearch: Agentic Medical Assistant",
      description:
        "Built multimodal AI assistant developed for clinical researchers and radiologists. It integrates a custom Model Context Protocol (MCP) to coordinate multiple large language models and retrieval tools, enabling real-time access to web and PubMed data. The system uses a Retrieval-Augmented Generation (RAG) pipeline to provide domain specific answers to medical queries and generate preliminary radiology reports from image inputs. Built with Python and Streamlit, offers an intuitive interface for both text and image-based interactions, streamlining medical research and diagnostic workflows.",
      technologies: [
        "Python",
        "Flask",
        "React",
        "TypeScript",
        "WebSockets",
        "PostgreSQL",
        "LLM",
        "Docker",
        "RAG",
        "Streamlit",
        "Model Context Protocol",
        "PubMed API",
        "Healthcare AI",
        "Medical Imaging",
      ],
      link: "https://youtu.be/Q3a4GuCqoKQ?si=jfHi8kZ8uzTLEgd7",
      github: "https://github.com/Kush614/CliniSearch",
      image: "/images/470571074-08d28543-697e-4fd0-b163-c91f406b1115.png",
    },
    {
      title: "Zuno: Personal E-commerce Shopping Agent",
      description:
        "Zuno is an intelligent, multimodal shopping advisor with a Streamlit UI and a Fast API gateway backed by a LangChain/Gemini multi agent stack. It accepts text or image inputs (with EasyOCR for query extraction), uses SerpAPI to retrieve products, similar images, and video reviews, and applies a Comparison Agent to weight price vs. rating. An Orchestrator Agent coordinates tools and delivers a concise, human-readable recommendation via a single clean API.",
      technologies: [
        "Python",
        "Django",
        "Node.js",
        "TypeScript",
        "PostgreSQL",
        "Docker",
        "LangChain",
        "Gemini API",
        "Fast API",
        "Streamlit",
        "EasyOCR",
        "SerpAPI",
        "Multi-Agent Systems",
        "Computer Vision",
      ],
      link: "https://www.youtube.com/watch?v=JIwXa71ZoAY",
      github: "https://github.com/Kush614/Zuno",
      image: "/images/1759214581739.jpeg",
    },
    {
      title: "CredLess – AI-Powered Credit Risk Analyzer",
      description:
        "Built an AI-powered web app to assess credit risk from debit transaction history. Applied unsupervised clustering to generate pseudo-labels and trained a neural network for multi-class risk prediction. Integrated Google Gemini API for LLM-generated insights and financial recommendations. Secured PDF report downloads with Auth0.",
      technologies: [
        "Python",
        "Machine Learning",
        "Neural Networks",
        "Gemini API",
        "Auth0",
        "Clustering",
        "TensorFlow",
        "PyTorch",
        "Scikit-learn",
        "Pandas",
        "NumPy",
        "Flask",
        "Financial Analytics",
      ],
      link: "https://github.com/Kush614/Credless",
      github: "https://github.com/Kush614/Credless",
      image: "/images/1744091535404.jpeg",
    },
    {
      title: "Team Solarium - Self-Driving Solar-Electric Car",
      description:
        "Developed an autonomous driving system for a solar electric vehicle, including lane detection, IoT integration, and dynamic path planning. The project was highlighted in EVreporter e-magazine and raised 1.2 lacs INR.",
      technologies: [
        "Python",
        "OpenCV",
        "TensorFlow",
        "IoT",
        "Cloud Computing",
        "Machine Learning",
        "Computer Vision",
        "IBM Cloud",
        "Autonomous Systems",
        "Path Planning",
        "A* Algorithm",
        "Dijkstra",
        "Nvidia Jetson Nano",
      ],
      link: "https://linktr.ee/kushise",
      github: "https://linktr.ee/kushise",
      image: "https://i.imgur.com/lIXP6xN.png",
    },
    {
      title: "Tree Counting and Detection Automation using CNN",
      description:
        "Developed an unsupervised machine learning algorithm using CNN to count and track trees in high-resolution satellite and drone images. Achieved 98% accuracy, making it valuable for the palm and agriculture industry.",
      technologies: [
        "Python",
        "CNN",
        "Machine Learning",
        "Image Processing",
        "TensorFlow",
        "Keras",
        "Computer Vision",
        "Satellite Imagery",
        "Deep Learning",
        "Object Detection",
      ],
      link: "https://github.com/Kush614/Tree-Counting-using-CNN",
      github: "https://github.com/Kush614/Tree-Counting-using-CNN",
      image: "https://i.imgur.com/Zlg2oRx.png",
    },
    {
      title: "Python Simple Math Interpreter",
      description:
        "Developed an interpreter in Python to evaluate basic math calculations. The project involved lexer and parser components, providing insights into how computers process human-readable text.",
      technologies: [
        "Python",
        "Interpreter Design",
        "Lexical Analysis",
        "Parsing",
        "Compiler Design",
        "AST",
        "Token Generation",
      ],
      link: "https://github.com/Kush614/Simple-Math-python-interpreter",
      github: "https://github.com/Kush614/Simple-Math-python-interpreter",
      image: "https://i.imgur.com/qESceoq.jpeg",
    },
    {
      title: "COVID-19 Detection from X-ray Images",
      description:
        "Developed a project to classify X-ray scans as healthy, pneumonic, or COVID positive. Used ResNet18 network pre-trained on ImageNet and achieved 98% accuracy in COVID detection.",
      technologies: [
        "Python",
        "Deep Learning",
        "ResNet18",
        "Image Classification",
        "PyTorch",
        "Transfer Learning",
        "Medical Imaging",
        "Computer Vision",
        "CNN",
      ],
      link: "https://github.com/Kush614/Covid-19-detection-with-Pytorch-using-Chest-X-ray",
      github: "https://github.com/Kush614/Covid-19-detection-with-Pytorch-using-Chest-X-ray",
      image: "https://i.imgur.com/k5cV2Yo.png",
    },
    {
      title: "Shoe Shopping Cart",
      description:
        "Built an interactive shopping cart UI using React, allowing users to browse and add/remove shoes from the cart seamlessly. Integrated cart functionality, product filtering, and checkout processes, enhancing user experience.",
      technologies: ["React.js", "JavaScript", "HTML", "CSS", "Frontend Development", "E-commerce", "UI/UX Design"],
      link: "https://kushiseringovertask.netlify.app/",
      github: "https://github.com/Kush614/Shoe-Shopping-Cart",
      image: "https://i.imgur.com/KZxUeWm.png",
    },
    {
      title: "Kush.AI",
      description:
        "An AI-powered portfolio chatbot that showcases my skills, projects, and resume, using the Gemini API.",
      technologies: [
        "React.js",
        "Next.js",
        "JavaScript",
        "TypeScript",
        "Gemini API",
        "API Integration",
        "Chatbot Development",
        "NLP",
      ],
      link: "https://github.com/Kush614/Kush-Resume-AI-Assistant-based-Portfolio",
      github: "https://github.com/Kush614/Kush-Resume-AI-Assistant-based-Portfolio",
      image: "https://i.imgur.com/IszDMOq.png",
    },
  ]

  return (
    <section id="projects" className="py-16 md:py-24">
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
              Projects
            </Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Featured Projects</h2>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A selection of my recent work and personal projects.
            </p>
          </div>
        </motion.div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 py-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="transition-all duration-300"
            >
              <Card className="overflow-hidden h-full hover:shadow-lg hover:border-primary/50 transition-all duration-300">
                <Link href={project.link} target="_blank" rel="noreferrer">
                  <div className={`aspect-video overflow-hidden group cursor-pointer relative ${project.image === "/images/intel-marketplace.jpg" ? "bg-muted" : ""}`}>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                      <Button variant="outline" size="sm" className="bg-background/80 hover:bg-background">
                        <Eye className="mr-2 h-4 w-4" />
                        Preview
                      </Button>
                    </div>
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className={`w-full h-full transition-transform duration-500 ${project.image === "/images/intel-marketplace.jpg" ? "object-contain group-hover:scale-105" : "object-cover group-hover:scale-110"}`}
                    />
                  </div>
                </Link>
                <CardHeader>
                  <CardTitle className="hover:text-primary transition-colors duration-300 cursor-pointer">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 5).map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors duration-300"
                        onClick={() => window.open(`https://www.google.com/search?q=${tech}+programming`, "_blank")}
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 5 && (
                      <Badge variant="outline" className="cursor-default">
                        +{project.technologies.length - 5} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Link href={project.github} target="_blank" rel="noreferrer">
                    <Button
                      variant="outline"
                      size="sm"
                      className="group transition-all duration-300 hover:border-primary bg-transparent"
                    >
                      <Github className="mr-2 h-4 w-4 group-hover:text-primary transition-colors duration-300" />
                      Code
                    </Button>
                  </Link>
                  <Link href={project.link} target="_blank" rel="noreferrer">
                    <Button size="sm" className="group transition-all duration-300 transform hover:scale-105">
                      <ExternalLink className="mr-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      Live Demo
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
