import Java from "../img/skills/Java.webp";
import Python from "../img/skills/python.webp";
import CPP from "../img/skills/CPP.webp";
import C from "../img/skills/c.webp";
import SQL from "../img/skills/sql.png";
import JavaScript from "../img/skills/JS.webp";
import Typescript from "../img/skills/TS.webp";
import Haskell from "../img/skills/haskell.webp";
import HTML from "../img/skills/html.webp";
import CSS from "../img/skills/css.webp";
import MySQL from "../img/skills/mysql.svg";
import Microsoft from "../img/skills/sqlserver.svg";
import MongoDB from "../img/skills/mongodb.svg";
import Node from "../img/skills/nodejs.webp";
import React from "../img/skills/React.webp";
import Svelte from "../img/skills/svelte.webp";
import Bootstrap from "../img/skills/bootstrap.webp";
import Git from "../img/skills/github.webp";
import FastAPI from "../img/skills/Fastapi.webp";
import RestAPI from "../img/skills/api.webp";
import Jest from "../img/skills/jest.webp";
import Postman from "../img/skills/postman.webp";
// Icons from Devicon (https://devicon.dev, MIT licence)
import PostgreSQL from "../img/skills/postgresql.svg";
import Redis from "../img/skills/redis.svg";
import Docker from "../img/skills/docker.svg";
import Linux from "../img/skills/linux.svg";
import Flask from "../img/skills/flask.svg";
import SpringBoot from "../img/skills/spring.svg";
import Cypress from "../img/skills/cypressio.svg";
import Pytest from "../img/skills/pytest.svg";
import NumPy from "../img/skills/numpy.svg";
import Pandas from "../img/skills/pandas.svg";
import ScikitLearn from "../img/skills/scikitlearn.svg";
import Express from "../img/skills/express.svg";
import Tailwind from "../img/skills/tailwindcss.svg";
import GitHubActions from "../img/skills/githubactions.svg";
import Prometheus from "../img/skills/prometheus.svg";
import Grafana from "../img/skills/grafana.svg";

// Skills grouped by category. Skills without an img are shown as text only.
export const skillGroups = [
  {
    category: "Languages",
    skills: [
      { name: "Java", img: Java },
      { name: "Python", img: Python },
      { name: "JavaScript", img: JavaScript },
      { name: "TypeScript", img: Typescript },
      { name: "C++", img: CPP },
      { name: "C", img: C },
      { name: "SQL", img: SQL },
      { name: "Haskell", img: Haskell },
    ],
  },
  {
    category: "Backend & Systems",
    skills: [
      { name: "Spring Boot", img: SpringBoot },
      { name: "Node.js", img: Node },
      { name: "Express", img: Express },
      { name: "FastAPI", img: FastAPI },
      { name: "Flask", img: Flask },
      { name: "REST APIs", img: RestAPI },
      { name: "WebSocket" },
      { name: "JWT" },
      { name: "RBAC" },
      { name: "System Design" },
      { name: "Distributed Systems" },
    ],
  },
  {
    category: "Data & Cloud",
    skills: [
      { name: "PostgreSQL", img: PostgreSQL },
      { name: "MySQL", img: MySQL },
      { name: "Microsoft SQL Server", img: Microsoft },
      { name: "MongoDB", img: MongoDB },
      { name: "Redis", img: Redis },
      { name: "Docker", img: Docker },
      { name: "GitHub Actions", img: GitHubActions },
      { name: "Prometheus", img: Prometheus },
      { name: "Grafana", img: Grafana },
      { name: "Linux", img: Linux },
      { name: "Git", img: Git },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React", img: React },
      { name: "Svelte", img: Svelte },
      { name: "Tailwind CSS", img: Tailwind },
      { name: "HTML", img: HTML },
      { name: "CSS", img: CSS },
      { name: "Bootstrap", img: Bootstrap },
    ],
  },
  {
    category: "AI / ML",
    skills: [
      { name: "LLMs" },
      { name: "Prompt Engineering" },
      { name: "Ollama" },
      { name: "scikit-learn", img: ScikitLearn },
      { name: "NumPy", img: NumPy },
      { name: "Pandas", img: Pandas },
      { name: "NLP" },
    ],
  },
  {
    category: "Testing",
    skills: [
      { name: "Jest", img: Jest },
      { name: "Cypress", img: Cypress },
      { name: "Pytest", img: Pytest },
      { name: "JUnit 5" },
      { name: "Testcontainers" },
      { name: "k6" },
      { name: "Postman", img: Postman },
      { name: "Unit Testing" },
      { name: "Integration Testing" },
    ],
  },
  {
    category: "Enterprise Tools",
    skills: [
      { name: "Microsoft Entra ID" },
      { name: "SharePoint" },
      { name: "SAP S/4HANA (EWM, MM)" },
    ],
  },
];
