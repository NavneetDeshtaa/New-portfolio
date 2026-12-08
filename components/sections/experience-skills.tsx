import { Container } from "../container";
import { MagicCard, MotionUp, Timeline } from "../animations";
import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";
import { Heading } from "../";
import { FaJava, FaPython, FaDocker, FaTheaterMasks } from "react-icons/fa";
import {
  SiSpringboot,
  SiApachekafka,
  SiPostgresql,
  SiRedis,
  SiFastapi,
  SiDotnet,
  SiPrometheus,
  SiGrafana,
} from "react-icons/si";

function sortByStartDate(arr: any[]): any[] {
  return arr.toSorted(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()
  );
}

export function ExperienceSkills() {

  const experiences = [
    {
      companyName: "NIT HAMIRPUR",
      position: "B.Tech in Electronics & Communication",
      startDate: "2022-11-15",
      endDate: "2026-06-01",
      companyLogo: "/NIT-Hamirpur-Logo.webp",
      jobDescription: [
        "⚡Completed B.Tech in Electronics and Communication Engineering (2022–2026).",
        "Built strong foundations in computer systems, data structures, algorithms, and Full Stack Development.",
        "Regularly participated in recreational sports activities, including volleyball and badminton.",
      ],
    },
    {
      companyName: "SpringDale School",
      position: "Formal Education",
      startDate: "2012-04-05",
      companyLogo: "/springdale-school.webp",
      endDate: "2021-04-05",
      jobDescription: [
        "⚡I have scored 93% in Matric and 96% in 12th Boards.",
        " Engaged actively in diverse academic pursuits, fostering a well-rounded skill set and a thirst for knowledge.",
        " Participated in many Quizes, Science Models( representing Model at IIT,Delhi).",
      ],
    },
    {
        companyName: "BlackRock",
        position: "Software Engineer",
        startDate: "2026-01-19",
        companyLogo:"/Blackrock-Logo.webp",
        endDate: "",
        jobDescription: [
          "⚡Engineering scalable backend plugins and automated workflows in C# and .NET with concurrency controls, service principal optimization, and throttling for high-volume production pipelines.",
          "Developing responsive React, TypeScript, and JavaScript UI components and form logic across enterprise CRM platforms to streamline large-scale operational workflows.",
          "Building an internal end-to-end test automation framework with Playwright, enabling reliable cross-browser and parallel test execution across critical releases.",
        ],
    },
  ];

  const skills: {
    name: string;
    image?: string;
    icon?: React.ReactNode;
    url: string;
  }[] = [
    {
      name: "Java",
      icon: <FaJava className="h-10 w-10 text-orange-400" />,
      url: "https://www.java.com",
    },
    {
      name: "Spring Boot",
      icon: <SiSpringboot className="h-10 w-10 text-green-500" />,
      url: "https://spring.io/projects/spring-boot",
    },
    {
      name: "Kafka",
      icon: <SiApachekafka className="h-10 w-10 text-white" />,
      url: "https://kafka.apache.org",
    },
    {
      name: "PostgreSQL",
      icon: <SiPostgresql className="h-10 w-10 text-sky-400" />,
      url: "https://www.postgresql.org",
    },
    {
      name: "Redis",
      icon: <SiRedis className="h-10 w-10 text-red-500" />,
      url: "https://redis.io",
    },
    {
      name: "Python",
      icon: <FaPython className="h-10 w-10 text-yellow-400" />,
      url: "https://www.python.org",
    },
    {
      name: "FastAPI",
      icon: <SiFastapi className="h-10 w-10 text-emerald-400" />,
      url: "https://fastapi.tiangolo.com",
    },
    {
      name: "C# / .NET",
      icon: <SiDotnet className="h-10 w-10 text-purple" />,
      url: "https://dotnet.microsoft.com",
    },
    {
      name: "Playwright",
      icon: <FaTheaterMasks className="h-10 w-10 text-emerald-400" />,
      url: "https://playwright.dev",
    },
    {
      name: "Docker",
      icon: <FaDocker className="h-10 w-10 text-blue-400" />,
      url: "https://www.docker.com",
    },
    {
      name: "Prometheus",
      icon: <SiPrometheus className="h-10 w-10 text-orange-500" />,
      url: "https://prometheus.io",
    },
    {
      name: "Grafana",
      icon: <SiGrafana className="h-10 w-10 text-amber-400" />,
      url: "https://grafana.com",
    },
    { name: "React", image: "/ReactLogo.webp", url: "https://reactjs.org" },
    { name: "Node.js", image: "/nodejs-icon.webp", url: "https://nodejs.org" },
    { name: "Next.js", image: "/nextjs-icon.webp", url: "https://nextjs.org" },
    {
      name: "TypeScript",
      image: "/tslogo.webp",
      url: "https://www.typescriptlang.org",
    },
    {
      name: "JavaScript",
      image: "/js logo.webp",
      url: "https://www.javascript.com/",
    },
    {
      name: "Tailwind CSS",
      image: "/tailwindlogo.webp",
      url: "https://tailwindcss.com",
    },
    { name: "MongoDB", image: "/mongo logo.webp", url: "https://mongodb.com" },
    { name: "GitHub", image: "/git logo.webp", url: "https://github.com" },
    {
      name: "CSS",
      image: "/csslogo.webp",
      url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
    },
    {
      name: "VS Code",
      image: "/vscode logo.webp",
      url: "https://code.visualstudio.com",
    },
  ];

  const certificates = [
    {
      title: "JavaScript(Intermediate)",
      image: "/hackerrank.png",
      url: "https://www.hackerrank.com/certificates/iframe/72b727b8969f",
    },
    {
      title: "Software Engineering Job Simulation",
      image: "/forage.png",
      url: "https://drive.google.com/file/d/14R8vQBj0fW938mSPJuNk6xcUrKodJd8H/view?usp=drive_link",
    },
  ];

  const sortedExperiences = sortByStartDate(experiences);

  return (
    <section className="w-full py-10 md:py-20" id="about">
      <Container>
        
        <MotionUp delay={0.1}>
          <Heading className="text-5xl" text="Experience & Education" />
          <Timeline data={sortedExperiences} />
        </MotionUp>

        <MotionUp className="mt-10 p-0 py-10 rounded-lg" delay={0.1}>
          <Heading className="text-5xl" text="Expertise" />
          <Marquee
            speed={90}
            pauseOnHover
            className="mt-5 overflow-hidden py-5"
          >
            {skills.map((skill, index) => (
              <MagicCard
                className="hover:scale-105 transition-all duration-500 w-40 h-40 ms-10 flex-col items-center justify-center shadow-2xl whitespace-nowrap text-4xl"
                gradientColor="#262626"
                key={index}
              >
                <div className="flex flex-col items-center w-full gap-2">
                  {skill.image ? (
                    <Image
                      src={skill.image}
                      alt={skill.name}
                      width={80}
                      height={80}
                      className="h-16 w-16 rounded-full object-cover border border-white bg-white"
                    />
                  ) : (
                    <div className="h-16 w-16 rounded-full border border-white/20 bg-slate-950 flex items-center justify-center">
                      {skill.icon}
                    </div>
                  )}
                  <h6 className="text-start text-lg font-bold text-blue-100">
                    {skill.url ? (
                      <Link
                        target="_blank"
                        href={skill.url}
                        className="hover:underline"
                      >
                        {skill.name}
                      </Link>
                    ) : (
                      skill.name
                    )}
                  </h6>
                </div>
              </MagicCard>
            ))}
          </Marquee>
        </MotionUp>

        <MotionUp className="mt-10 p-0 py-10 rounded-3xl" delay={0.1}>
          {certificates.length > 1 ? (
            <Heading className="text-5xl" text="Certifications" />
          ) : (
            <Heading text={`${certificates[0].title} Certified`} />
          )}
          {certificates.length === 1 ? (
            <div className="max-w-3xl mx-auto mt-8 relative">
              <a
                href={certificates[0].url}
                target="_blank"
                rel="noopener noreferrer"
                title={certificates[0].title}
                className="block border border-gray-400 shadow-lg rounded-3xl overflow-hidden"
              >
                <Image
                  src={certificates[0].image}
                  alt={certificates[0].title}
                  width={1280}
                  height={800}
                  className="rounded-3xl w-full h-full object-cover"
                />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {certificates.map((certificate, index) => (
                <a
                  href={certificate?.url || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={index}
                  className="block border border-gray-300 hover:border-gray-500 transition-all shadow-md rounded-3xl overflow-hidden"
                >
                  <Image
                    src={certificate.image}
                    alt={certificate.title}
                    width={1280}
                    height={720}
                    className="w-full max-h-[400px] aspect-square rounded-3xl"
                  />
                </a>
              ))}
            </div>
          )}
        </MotionUp>

      </Container>
    </section>
  );
}
