"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, Filter, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const projects = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-featured e-commerce platform with payment integration, inventory management, and real-time order tracking.",
    longDescription: "Built a comprehensive e-commerce solution featuring user authentication, product catalog with advanced filtering, shopping cart, Stripe payment integration, order management, and admin dashboard. Implemented real-time inventory updates using WebSockets.",
    image: "/projects/ecommerce.jpg",
    technologies: ["Next.js", "TypeScript", "Prisma", "MySQL", "Stripe", "Tailwind CSS"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: true,
    category: "Full Stack",
  },
  {
    id: "2",
    title: "Project Management Tool",
    description: "A collaborative project management application with real-time updates, task boards, and team collaboration features.",
    longDescription: "Developed a Kanban-style project management tool with drag-and-drop functionality, real-time collaboration, file attachments, comments, and team management. Features include sprint planning, time tracking, and analytics dashboard.",
    image: "/projects/project-mgmt.jpg",
    technologies: ["React", "Node.js", "Socket.io", "MongoDB", "Redux"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: true,
    category: "Full Stack",
  },
  {
    id: "3",
    title: "AI Content Generator",
    description: "An AI-powered content generation tool using OpenAI's GPT API for blog posts, social media, and marketing copy.",
    longDescription: "Created an AI content generation platform leveraging OpenAI's API. Features include multiple content templates, tone customization, content history, and export options. Implemented rate limiting and usage tracking.",
    image: "/projects/ai-content.jpg",
    technologies: ["Next.js", "OpenAI API", "Tailwind CSS", "Vercel"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: false,
    category: "AI/ML",
  },
  {
    id: "4",
    title: "Real-Time Chat App",
    description: "A modern chat application with real-time messaging, file sharing, and video calling capabilities.",
    longDescription: "Built a real-time chat application with WebSocket support for instant messaging. Features include group chats, direct messages, file sharing, emoji reactions, read receipts, and WebRTC video calling.",
    image: "/projects/chat-app.jpg",
    technologies: ["React", "Socket.io", "WebRTC", "Node.js", "Redis"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: false,
    category: "Full Stack",
  },
  {
    id: "5",
    title: "Portfolio Website",
    description: "A stunning portfolio website showcasing projects and skills with modern animations and dark mode.",
    longDescription: "Designed and developed this portfolio website using Next.js 14, featuring smooth animations with Framer Motion, dark mode support, blog system, and contact form with email notifications.",
    image: "/projects/portfolio.jpg",
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: true,
    category: "Frontend",
  },
  {
    id: "6",
    title: "Analytics Dashboard",
    description: "A comprehensive analytics dashboard with interactive charts, data visualization, and reporting features.",
    longDescription: "Created a business analytics dashboard with interactive charts using Chart.js, data filtering, custom reports, and export functionality. Implemented real-time data updates and responsive design.",
    image: "/projects/analytics.jpg",
    technologies: ["React", "Chart.js", "D3.js", "Node.js", "PostgreSQL"],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
    featured: false,
    category: "Frontend",
  },
];

const categories = ["All", "Full Stack", "Frontend", "AI/ML"];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-20 md:py-32">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            My <span className="text-gradient">Projects</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A collection of projects I&apos;ve worked on, from full-stack applications
            to AI-powered tools and everything in between.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex flex-wrap justify-center gap-2 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "gradient-primary text-white" : ""}
            >
              {category}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
                className="group"
              >
                <div
                  className="relative bg-card rounded-2xl border border-border overflow-hidden cursor-pointer hover:border-violet-500/30 transition-all"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Image Placeholder */}
                  <div className="relative h-48 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-4xl font-bold text-gradient opacity-50">
                        {project.title[0]}
                      </span>
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-white font-medium">View Details</span>
                    </div>

                    {/* Featured Badge */}
                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white border-0">
                          Featured
                        </Badge>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-gradient transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Project Modal */}
        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-2xl">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle className="text-2xl">
                    {selectedProject.title}
                  </DialogTitle>
                  <DialogDescription>
                    {selectedProject.category}
                  </DialogDescription>
                </DialogHeader>

                {/* Image Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-6xl font-bold text-gradient opacity-30">
                      {selectedProject.title[0]}
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground">
                  {selectedProject.longDescription}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4">
                  <Button asChild className="gradient-primary text-white">
                    <Link href={selectedProject.liveUrl} target="_blank">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Live Demo
                    </Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href={selectedProject.repoUrl} target="_blank">
                      <Github className="mr-2 h-4 w-4" />
                      View Code
                    </Link>
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
