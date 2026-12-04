import smartSurveillance from "../img/smart-surve.jpg";
import foodSurvey from "../img/food-survey.jpg";

import Portfolio from "../img/project/portfolio.png";
import AlgorithmVisualizer from "../img/project/algorithm visualizer.avif";
import WeatherCheck from "../img/project/weatherApp.jpg";
import Tetris from "../img/project/tetris.jpg";
import EcommerceApp from "../img/project/ecomm.jpg";
import TypingSpeedTest from "../img/project/type.jpg";

import BankingSystem from "../img/project/banking.avif";
import Todo from "../img/project/todo.avif";
import Sudoku from "../img/project/sudolu.avif";
import EcommerceWebsite from "../img/project/ecomm2.avif";

import { HddStack, ShieldLock, Bug, Link45deg, Folder2Open } from "react-bootstrap-icons";

const github = "https://github.com/PriyaJ31";

// Project and Publication data
export const publications = [
    { 
        title: "Smart Surveillance System Using Face Detection for Residentials",
        summary: "Research paper on using face detection for surveillance in residential settings.",
        Publisher: "IEEE",
        link: "https://ieeexplore.ieee.org/document/9825346", 
        imgUrl: smartSurveillance
    },
    { 
        title: "A Survey Paper on Food Sensor Technologies and their process",
        summary: "Survey of food sensor technologies and the processes behind them.",
        Publisher: "IEEE",
        link: "https://ieeexplore.ieee.org/document/9388523",
        imgUrl: foodSurvey
    }  
];

export const frontend_projects = [
    { title: "Personal Portfolio Website", summary: "My personal website, presenting my experience, skills, projects and publications.", description: "React.js + HTML + CSS + Bootstrap + node", imgUrl: Portfolio, link: `${github}/Portfolio-main` },
    { title: "Algorithm Visualizer", summary: "Shows how algorithms work through step-by-step visuals in the browser.", description: "React.js + JS + DSA", imgUrl: AlgorithmVisualizer },
    { title: "Weather Check", summary: "Web app for looking up weather conditions.", description: "React.js + HTML + CSS", imgUrl: WeatherCheck },
    { title: "Tetris Game", summary: "Browser version of the classic block-stacking puzzle game.", description: "HTML + CSS + JS", imgUrl: Tetris },
    { title: "Typing Speed Test", summary: "Web app that measures how fast and accurately you type.", description: "React.JS + HTML + CSS + JS", imgUrl: TypingSpeedTest },
    { title: "Ecommerce Website", summary: "Online store front end for browsing products and shopping.", description: "React.js + JS + HTML + CSS", imgUrl: EcommerceApp },
  ];

  export const backend_projects = [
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
      title: "BugzApp",
      summary: "Bug tracking REST API with user authentication and endpoints for reporting and managing bugs.",
      description: "Node.js + Express + PostgreSQL + JWT",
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
    { title: "Banking System", summary: "Backend application for managing bank accounts and transactions.", description: "Java + Spring boot +MySQL", imgUrl: BankingSystem },
    { title: "To Do List", summary: "Task manager for adding, tracking and completing to-dos.", description: "Java + Spring boot + HTML", imgUrl: Todo },
    { title: "Sudoku", summary: "Sudoku puzzle program written in C++.", description: "CPP", imgUrl: Sudoku },
    { title: "Ecommerce website", summary: "Online store web application built with Django.", description: "Python + Django", imgUrl: EcommerceWebsite },
  ];