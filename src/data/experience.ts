import type { ExperienceProps } from "@/components/reusable/experience-card";

export const experiences: ExperienceProps[] = [
	{
		company: "AvaSure Healthcare",
		title: "Full Stack Software Engineer",
		workTime: "09/'24 - Present · Remote",
		description:
			"Architect and maintain fault-tolerant distributed .NET Core microservices on Azure Service Fabric powering real-time healthcare monitoring across multiple hospital deployments. Optimize high-frequency MongoDB queries, build React/TypeScript features with NUnit tests and Azure DevOps CI/CD, lead end-to-end production releases, and deploy Elasticsearch/Kibana observability with server-wide SSL.",
	},
	{
		company: "AI Collage Editor Platform (SaaS)",
		title: "Full Stack Software Engineer",
		workTime: "05/'26 - 09/'26 · Part-Time Contract · Remote",
		description:
			"Solely built a web-based canvas collage SaaS platform for gaming account showcases with a native LangChain AI assistant, resilient async queues, and GPU-optimized rendering handling 500–1,200+ skins in under a second. Delivered versioned collage snapshotting and forking, automated anti-cheat screening, and a NestJS backend with JWT auth, custom subscription plans, tiered AI token billing, and real-time admin analytics.",
	},
	{
		company: "WebCraft Studio",
		title: "Full Stack Web Developer",
		workTime: "10/'22 - 09/'24 · Remote",
		description:
			"Coordinated a 3-developer team in the end-to-end delivery of custom web solutions, building backend services with .NET and PostgreSQL alongside high-traffic e-commerce platforms and dynamic corporate catalogs using Next.js and Vite. Led code reviews, facilitated Agile workflows, and streamlined Docker deployments to Linux VPS environments via automated CI/CD pipelines.",
	},
	{
		company: "Freelance",
		title: "Web Developer (.NET, Node.js)",
		workTime: "02/'21 - 10/'22 · Remote",
		description:
			"Created and delivered custom web applications and high-converting landing pages using React, Next.js, .NET, and NestJS. Engineered fault-tolerant backend APIs backed by PostgreSQL and MySQL with JWT and OAuth authentication, automated C# test suites, and optimized SQL / LINQ queries.",
	},
];
