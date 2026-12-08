import { FaLocationArrow, FaGithub } from "react-icons/fa6";
import {
  MagicButton,
  MotionUp,
  Highlight,
  TextAppearAnimation,
} from "../animations";
import { Container } from "../container";
import Image from "next/image";
import { DotBackground, Heading } from "../";

export function Hero() {
  const data = {
    personalInfo: {
      name: "Navneet Deshta",
      position: "Software Engineer",
      address: "From India - Building for the world",
      github: "https://github.com/NavneetDeshtaa",
      setupImage: "/contact.webp",
      profileImage: "/ProfilePicNew.jpeg",
      moreInfo: `🔹Software Engineer focused on high-throughput distributed systems, low-latency Java architecture, and end-to-end full-stack engineering.\n\n🔹Experienced in building scalable web applications and microservices with Java (Spring Boot), C#/.NET, Python (FastAPI), React, and TypeScript.\n\n🔹Engineered production-grade systems including an LMAX Disruptor order matching engine, a double-entry Kafka payment platform, and a LangGraph/RAG contract intelligence suite.\n\n🔹Strong foundation in data structures, algorithms, system design, and automated engineering workflows.`,
    },
  };

  const personalInfo = data.personalInfo;

  return (
    <DotBackground className="pt-20" spotlight>
      <Container className="flex justify-center relative z-10 w-full">
        <div className="flex flex-col items-center justify-center w-full">
          <MotionUp delay={0}>
            <h1 className="text-3xl md:text-6xl text-neutral-700 dark:text-blue-100 !leading-snug text-center mx-auto font-[900]">
              Hi 👋, I&apos;m {personalInfo.name.split(" ")[0]} Deshta
              <br />
              <Highlight delay={1.8}>{personalInfo.position}</Highlight>
            </h1>
          </MotionUp>

          <MotionUp delay={0.3} className="my-4">
            <h6 className="text-center !leading-7 md:!leading-10 font-semibold text-2 lg:text-3xl max-w-xl text-blue-100">
              {personalInfo.address}

              <div className="mt-1">
                <Highlight delay={1.8}>Full Stack</Highlight> ·{" "}
                <Highlight delay={1.8}>System Design</Highlight> ·{" "}
                <Highlight delay={1.8}>CRM</Highlight>
              </div>
            </h6>
          </MotionUp>

          <MotionUp delay={0.6} className="flex items-center gap-3 mt-5">
            <MagicButton
              title="Say Hi"
              icon={<FaLocationArrow />}
              position="right"
              className="w-[150px] text-lg"
              scroll="#contact"
            />

            <MagicButton
              title="Github"
              icon={<FaGithub />}
              position="right"
              className="w-[150px] text-lg"
              externalLink={personalInfo.github}
            />
          </MotionUp>
        </div>
      </Container>

<Container className="mt-20 lg:mt-20 z-20 relative max-w-6xl">
  <MotionUp delay={0.9}>
    <div
      className="
        relative overflow-hidden
        rounded-3xl
        border border-white/10
        bg-white/[0.01]
        backdrop-blur-xl
        p-5 md:p-8 lg:p-10
        shadow-[0_0_40px_rgba(59,130,246,0.04)]
      "
    >
      {/* Gradient Glow — dimmed */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      <div className="relative flex flex-col-reverse lg:flex-row items-center gap-10">
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-[65%]">
          <Heading
            text="Introduction"
            className="uppercase mb-6 text-left text-purple text-3xl font-extrabold tracking-wide"
          />
          <div className="space-y-4 text-neutral-300 text-[16px] leading-7">
            {personalInfo.moreInfo
              .split("\n\n")
              .map((paragraph, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-blue-400 mt-1.5 text-sm">
                    ◆
                  </span>
                  <p>{paragraph.replace("🔹", "")}</p>
                </div>
              ))}
          </div>
          <TextAppearAnimation
            className="
              text-white italic font-bold
              text-xl mt-8 uppercase
              tracking-widest
            "
            text="Consistency. Growth. Impact."
          />
        </div>
        {/* RIGHT IMAGE */}
        <div className="w-full lg:w-[35%] flex justify-center">
          <div className="relative group">
            {/* Glow background — dimmed */}
            <div className="absolute -inset-2 bg-gradient-to-br from-blue-500/10 to-purple-500/10 blur-2xl opacity-30 rounded-full" />
            {/* Image container — circular */}
            <div
              className="
                relative
                rounded-full
                overflow-hidden
                border-2 border-white/20
                bg-white/5
                shadow-xl
                w-[260px] h-[260px]
                lg:w-[300px] lg:h-[300px]
              "
            >
              <Image
                src={personalInfo.profileImage}
                width={300}
                height={300}
                alt={personalInfo.name}
                className="
                  w-full
                  h-full
                  object-cover
                  object-[54%_55%]
                  origin-[54%_50%]
                  scale-125
                  transition-transform
                  duration-500
                  group-hover:scale-[1.35]
                "
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </MotionUp>
</Container>
    </DotBackground>
  );
}
