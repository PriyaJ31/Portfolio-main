import {
  HddStack, ShieldLock, Bug, Link45deg, Folder2Open, CameraVideo, CupHot,
  PersonWorkspace, BarChartLine, CloudSun, Grid3x3Gap, Keyboard, Cart3,
  Bank, ListCheck, Grid3x3, Shop, TicketPerforated
} from "react-bootstrap-icons";

const github = "https://github.com/PriyaJ31";

// Project and Publication data
export const publications = [
    { 
        title: "Smart Surveillance System Using Face Detection for Residentials",
        summary: "Research paper on using face detection for surveillance in residential settings.",
        Publisher: "IEEE",
        link: "https://ieeexplore.ieee.org/document/9825346", 
        icon: CameraVideo
    },
    { 
        title: "A Survey Paper on Food Sensor Technologies and their process",
        summary: "Survey of food sensor technologies and the processes behind them.",
        Publisher: "IEEE",
        link: "https://ieeexplore.ieee.org/document/9388523",
        icon: CupHot
    }  
];

export const frontend_projects = [
    { title: "Personal Portfolio Website", summary: "My personal website, presenting my experience, skills, projects and publications.", description: "React.js + HTML + CSS + Bootstrap + node", icon: PersonWorkspace, link: `${github}/Portfolio-main` },
    { title: "Algorithm Visualizer", summary: "Shows how algorithms work through step-by-step visuals in the browser.", description: "React.js + JS + DSA", icon: BarChartLine },
    { title: "Weather Check", summary: "Web app for looking up weather conditions.", description: "React.js + HTML + CSS", icon: CloudSun },
    { title: "Tetris Game", summary: "Browser version of the classic block-stacking puzzle game.", description: "HTML + CSS + JS", icon: Grid3x3Gap },
    { title: "Typing Speed Test", summary: "Web app that measures how fast and accurately you type.", description: "React.JS + HTML + CSS + JS", icon: Keyboard },
    { title: "Ecommerce Website", summary: "Online store front end for browsing products and shopping.", description: "React.js + JS + HTML + CSS", icon: Cart3 },
  ];

  export const backend_projects = [
    {
      title: "TicketRush Booking Platform",
      summary: "Full-stack ticket booking platform that recorded zero double bookings in a load test of 5,000 simulated users competing for 500 seats, using atomic Redis holds, optimistic locking and idempotent payments.",
      description: "Java 21 + Spring Boot + PostgreSQL + Redis + React + TypeScript",
      icon: TicketPerforated,
      link: `${github}/ticketrush`
    },
    {
      title: "Distributed Job Processing System",
      summary: "Asynchronous job processing backend with a Redis task queue, a separate worker service, retries, cancellation, and job status tracking.",
      description: "Python + FastAPI + Redis + PostgreSQL + Docker",
      icon: HddStack,
      link: `${github}/distributed-job-processing-system`
    },
    {
      title: "AI Security Log Analyzer",
      summary: "Ingests Linux security logs, detects brute-force-like activity, and uses a locally hosted LLM to summarize incidents and recommend actions.",
      description: "FastAPI + PostgreSQL + Ollama (Gemma 3) + Docker",
      icon: ShieldLock,
      link: `${github}/ai-security-log-analyzer`
    },
    {
      title: "BugZapp",
      summary: "Full-stack bug reporting and moderation platform with upvotes, comments, contributor reputation and an admin analytics dashboard.",
      description: "React + Node.js + Express + PostgreSQL + JWT + Docker",
      icon: Bug,
      link: `${github}/bugzapp-full-project`
    },
    {
      title: "URL Shortener API",
      summary: "Creates short links with URL validation and duplicate detection, and tracks click counts and last access.",
      description: "Python + Flask + SQLAlchemy + SQLite",
      icon: Link45deg,
      link: `${github}/url-shortner-api`
    },
    {
      title: "File Organizer CLI",
      summary: "Command-line tool that sorts files into folders by type, with a dry-run mode to preview changes.",
      description: "Python",
      icon: Folder2Open,
      link: `${github}/file-organizer-cli`
    },
    { title: "Banking System", summary: "Backend application for managing bank accounts and transactions.", description: "Java + Spring boot +MySQL", icon: Bank },
    { title: "To Do List", summary: "Task manager for adding, tracking and completing to-dos.", description: "Java + Spring boot + HTML", icon: ListCheck },
    { title: "Sudoku", summary: "Sudoku puzzle program written in C++.", description: "CPP", icon: Grid3x3 },
    { title: "Ecommerce website", summary: "Online store web application built with Django.", description: "Python + Django", icon: Shop },
  ];