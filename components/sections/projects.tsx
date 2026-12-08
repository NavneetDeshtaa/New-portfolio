"use client";

import { Container } from "../container";
import {
    MotionUp,
    ProjectCard,
    MagicButton,
    Modal,
    ModalBody,
    ModalContent,
} from "../animations";
import { SmallGridBackground } from "../bg-patterns";
import { useState, useMemo } from "react"; 
import Image from "next/image";
import Link from "next/link";
import { useModal } from "@/context";
import { FaEye, FaGithub } from "react-icons/fa";
import { Heading } from "../";
import { Project } from "../../lib/types"; 

const projects: Project[] = [
    {
        title: "Distributed Payment Infrastructure",
        period: "September 2026",
        description:
            "Polyglot distributed payment engine with Spring Cloud Edge Gateway, Kafka, FastAPI ML fraud scoring, atomic transactional outbox, double-entry ledger, and adaptive lag-based backpressure.",
        highlights: [
            "Developed a payment platform (Spring Gateway, Kafka, FastAPI) with an atomic transactional outbox (200ms/100-batch) and Redis caching, achieving 23.2 ms P50 / 45 ms P99 ingestion latency.",
            "Built a double-entry ledger (SUM(DEBIT)=SUM(CREDIT)) using optimistic locking and PostgreSQL advisory locks, achieving 334+ TPS burst throughput with 100% success and $0.00 imbalance.",
            "Implemented adaptive backpressure driven by Kafka consumer lag with retries/DLQ, and reconciliation audits, monitored via Prometheus & Grafana.",
        ],
        techStack: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Redis", "FastAPI", "React", "Docker", "Prometheus", "Grafana"],
        images: ["/payment01.png", "/payment02.png"],
        gitUrl: "https://github.com/NavneetDeshtaa/Distributed-Payment-System-",
    },
    {
        title: "MatchStick - High-Performance Order Matching Engine",
        period: "November 2026",
        description:
            "Low-latency Java 17 exchange engine built on a single-writer LMAX Disruptor + Agrona MPSC pipeline, Fastutil price-time order book, zero-allocation FIX 4.2 gateway, and binary WAL.",
        highlights: [
            "Built a deterministic exchange engine on a single-writer LMAX Disruptor and Agrona MPSC pipeline, sustaining 3.15M+ ops/sec at 0.8 µs p50 / 2.2 µs p99 latency.",
            "Designed a price-time priority order book using Fastutil primitive maps and an intrusive doubly-linked list for O(log P) price lookup, O(1) FIFO matching, and O(1) cancels (4.15M+ cancels/sec; 513K+ ops/sec under live mixed traffic).",
            "Developed a zero-allocation hot path (TradePool and single-pass FIX 4.2 parser at 5.8M parses/sec, 0 B heap allocation), async SPSC binary WAL + atomic snapshots (1.08M+ events/sec crash recovery).",
        ],
        techStack: ["Java", "LMAX Disruptor", "Agrona", "Fastutil", "FIX 4.2", "WebSockets"],
        images: ["/matchstick01.png", "/matchstick02.png"],
        gitUrl: "https://github.com/NavneetDeshtaa/MATCHSTICK-Low-Latency-Order-Matching-Engine",
    },
    {
        title: "PACTUM - Contract Lifecycle Intelligence",
        period: "July 2026",
        description:
            "AI-powered contract lifecycle intelligence platform featuring hybrid PGvector + PostgreSQL RAG, a 4-stage LangGraph risk pipeline, MCP tool exposure, and Celery + Redis renewal automation.",
        highlights: [
            "Built a hybrid RAG pipeline with query routing across PGvector semantic search + PostgreSQL filtering, generating LLM responses with source citations.",
            "Implemented a 4-stage LangGraph pipeline for clause extraction, policy comparison and risk scoring, exposing 3 tools via MCP.",
            "Automated renewal tracking with Celery + Redis across 4 independent backend processes, using content-hash caching to cut redundant LLM calls.",
        ],
        techStack: ["FastAPI", "LangGraph", "PostgreSQL", "SQLAlchemy", "Alembic", "Celery", "Redis", "React/TypeScript", "Docker"],
        images: ["/pactum01.png", "/pactum02.png"],
        gitUrl: "https://github.com/NavneetDeshtaa/PACTUM---Contract-Lifecycle-Intelligence",
    },
    {
        title: "DevDock- IDE",
        description: "Developed a fully functional web-based IDE with support for real-time code editing, project creation, deletion, and code download functionality, allowing users to code in up to 7 programming languages.Implemented secure authentication using OTP-based email verification (Nodemailer, OTP-Generator), ensuring account security and preventing unauthorized access",
        techStack: [ "Node-Mailer","OTP-Generator","Monaco-Editor","React", "Tailwind CSS", "File-Saver", "Morgan"],
        images: ["/devdock01.png", "/devdock02.png"],
        liveUrl: "https://dev-dock-ide-navneet-deshtas-projects.vercel.app",
        gitUrl: "https://github.com/NavneetDeshtaa/DevDock--IDE",
    },
    {
        title: "Photo- Lytics",
        description: "Created an AI-powered platform that translates textual descriptions into detailed images, achieving 90% positive feedback during initial testing. Implemented Razorpay (TEST MODE) integration for efficient and secure payment gateway functionality, enabling 15+ trial subscriptions. Successfully generated over 70+ high-quality AI images and maintained a 97% success rate for error-free image generation.",
        techStack: ["Razorpay","Clip-drop API", "React", "TailwindCSS", "Bcrypt", ],
        images: ["/photolytics01.png", "/photolytics02.png"],
        liveUrl: "https://photo-lytics.vercel.app",
        gitUrl: "https://github.com/NavneetDeshtaa/PHOTO-LYTICS",
    },
    {
        title: "Chessverse -Backend Project",
        description: "Built a real-time multiplayer chess platform supporting two-player gameplay, featuring seamless turn-based interaction, robust game state updates, and sub-500ms latency. Successfully hosted 10+ active games and engaged 50+ players during the college hackathon and demo phase",
        techStack: ["Socket.IO", "Chessboard.js", "Node.Js", "Uuid","Chess.js"],
        images: ["/chess01.png", "/chess02.png"],
        liveUrl: "https://chess-game-1mz3.onrender.com",
        gitUrl: "https://github.com/NavneetDeshtaa/-CHESSVERSE",
    },
    {
        title: "Blog-Verse",
        description: " A dynamic blogging platform that empowers users to create, read, and share engaging content through a user-friendly interface featuring rich text editing, customizable profiles, social interactions",
        techStack: ["Node.js","JWT Tokens", "Express", "MongoDB"],
        images: ["/blog01.png", "/blog02.png"],
        liveUrl: "https://blog-verse-navneetdeshta.netlify.app/",
        gitUrl: "https://github.com/NavneetDeshtaa/BLOG-WEBSITE",
    },
    {
        title: "TUTION-MASTER",
        description: "Unlocking Educational Potential: Say goodbye to the struggle of finding the perfect mentor. Our platform seamlessly connects passionate mentors with eager students, transcending geographical boundaries and making quality education accessible to all.",
        techStack: [ "React","Node.js", "Express", "MongoDB"],
        images: ["/tution01.png", "/tution02.png"],
        gitUrl: "https://github.com/NavneetDeshtaa/TutionMaster",
    },
    {
        title: "GITSCOUT",
        description: "A Userfriendly platform that allow users to search for GitHub profiles, displaying their profile information, followers, following, and repositories and much more ....",
        techStack: ["Passport.Js","Node.js", "Express", "MongoDB"],
        images: ["/git01.png", "/git02.png"],
        liveUrl: "https://gitscout.onrender.com/",
        gitUrl: "https://github.com/NavneetDeshtaa/GITSCOUT-",
    },
];


const INITIAL_ITEMS = 3;

export function Projects() {
    const { modalData, setModalData, open, openModal } = useModal();

    const [showAll, setShowAll] = useState(false);

    const displayedItems = useMemo(
        () => (showAll ? projects : projects.slice(0, INITIAL_ITEMS)),
        [showAll]
    );

    const toggleShowMore = () => setShowAll((prev) => !prev);

    const handleSetModalContent = (data: Project) => {
        setModalData(data);
        openModal();
    };
    return (
        <SmallGridBackground className="py-10" id="projects">
            <Container>
                <MotionUp delay={0.1}>
                    <Heading className="text-4xl" text="Featured Engineering Projects" />

                    {/* Project Grid */}
                    <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {displayedItems.map((project) => (
                            <ProjectCard
                                key={project.title}
                                data={project}
                                onClick={() => handleSetModalContent(project)} 
                            />
                        ))}
                    </div>

                    {/* Show More/Less Button */}
                    {projects.length > INITIAL_ITEMS && (
                        <MagicButton
                            title={showAll ? "Show Less" : "Show More"}
                            handleClick={toggleShowMore}
                            className="mx-auto !block mt-12"
                        />
                    )}
                </MotionUp>
            </Container>

            {/* Modal for Project Details */}
            {modalData && open && (
                <Modal>
                    <ModalBody className="!max-w-[700px]">
                        <ModalContent className="mt-5">
                            {/* Modal Header */}
                            <div className="mb-5 flex items-center flex-wrap gap-x-5 gap-y-2">
                                <h5 className="text-xl font-semibold text-blue-100">
                                    {modalData?.title}
                                </h5>
                                {modalData?.period && (
                                    <span className="text-xs font-medium text-purple bg-purple/10 border border-purple/30 rounded-full px-3 py-1">
                                        {modalData.period}
                                    </span>
                                )}
                                <div className="flex gap-4 items-center">
                                    {modalData?.liveUrl && (
                                        <Link
                                            href={modalData.liveUrl}
                                            target="_blank"
                                            className="flex justify-center items-center text-purple"
                                        >
                                            <FaEye className="me-1" />
                                            <span className="text-[15px]">Check Live Site</span>
                                        </Link>
                                    )}
                                    {modalData?.gitUrl && (
                                        <Link
                                            href={modalData.gitUrl}
                                            target="_blank"
                                            className="flex justify-center items-center text-purple"
                                        >
                                            <FaGithub className="me-1" />
                                            <span className="relative top-[1px] text-[15px]">
                                                Get code
                                            </span>
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {/* Project Description */}
                            <div className="border border-gray-700 border-opacity-75 p-4 rounded-lg mb-5">
                                {modalData?.highlights && modalData.highlights.length > 0 ? (
                                    <ul className="space-y-2.5 text-sm text-blue-100 leading-relaxed list-disc pl-5">
                                        {modalData.highlights.map((item, idx) => (
                                            <li key={idx}>{item}</li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="leading-relaxed text-sm text-blue-100">
                                        {modalData?.description}
                                    </p>
                                )}
                            </div>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-3 mb-5">
                                {modalData?.techStack?.map((item) => (
                                    <p
                                        key={item}
                                        className="bg-slate-800/50 px-5 py-2 text-sm text-blue-100 rounded-sm"
                                    >
                                        {item}
                                    </p>
                                ))}
                            </div>

                            {/* Project Images */}
                            <div className="flex flex-wrap gap-x-2 gap-y-5 mb-5">
                                {modalData?.images?.map((image) => (
                                    <Link
                                        key={image}
                                        className="w-full sm:w-[49%]"
                                        href={image}
                                        target="_blank"
                                    >
                                        <Image
                                            src={image}
                                            alt={modalData.title}
                                            height={500}
                                            width={500}
                                            className="rounded-lg w-full max-h-48 cursor-pointer aspect-video object-cover"
                                        />
                                    </Link>
                                ))}
                            </div>
                        </ModalContent>
                    </ModalBody>
                </Modal>
            )}
        </SmallGridBackground>
    );
}




