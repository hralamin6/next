"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Download, Mail, MapPin, Briefcase, GraduationCap, Calendar } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const experiences = [
  {
    title: "Senior Full-Stack Developer",
    company: "Tech Company",
    period: "2022 - Present",
    description: "Leading development of scalable web applications using modern technologies.",
  },
  {
    title: "Full-Stack Developer",
    company: "Startup Inc.",
    period: "2020 - 2022",
    description: "Built and maintained multiple client projects using React and Node.js.",
  },
  {
    title: "Junior Developer",
    company: "Agency XYZ",
    period: "2018 - 2020",
    description: "Started my journey building responsive websites and web applications.",
  },
];

const education = [
  {
    degree: "Bachelor's in Computer Science",
    institution: "University of Technology",
    period: "2014 - 2018",
    description: "Graduated with honors, focused on software engineering and web technologies.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            {/* Image */}
            <motion.div
              variants={fadeInUp}
              className="relative order-2 lg:order-1"
            >
              <div className="relative max-w-md mx-auto lg:mx-0">
                {/* Decorative elements */}
                <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 -z-10" />
                
                {/* Main Image Container */}
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-muted">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    {/* Placeholder for profile image */}
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                      <span className="text-4xl font-bold text-white">D</span>
                    </div>
                  </div>
                </div>

                {/* Floating Card */}
                <motion.div
                  className="absolute -bottom-6 -right-6 bg-background border border-border rounded-xl p-4 shadow-xl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Available for work</p>
                      <p className="text-xs text-muted-foreground">Let&apos;s connect!</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              variants={fadeInUp}
              className="order-1 lg:order-2 text-center lg:text-left"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 text-sm font-medium text-violet-600 dark:text-violet-400 mb-6">
                <MapPin className="w-4 h-4" />
                Based in Dhaka, Bangladesh
              </span>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                About <span className="text-gradient">Me</span>
              </h1>

              <p className="text-lg text-muted-foreground mb-6">
                I&apos;m a passionate Full-Stack Developer with over 5 years of experience
                in building modern web applications. I specialize in creating beautiful,
                performant, and accessible digital experiences.
              </p>

              <p className="text-muted-foreground mb-8">
                When I&apos;m not coding, you can find me exploring new technologies,
                contributing to open-source projects, or sharing knowledge through
                blog posts and tutorials.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button
                  asChild
                  className="w-full sm:w-auto gradient-primary text-white"
                >
                  <Link href="/contact">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Me
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Separator />

      {/* Experience Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Work <span className="text-gradient">Experience</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My professional journey in the world of web development
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.title + exp.company}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative pl-8 pb-12 last:pb-0"
              >
                {/* Timeline line */}
                <div className="absolute left-0 top-2 bottom-0 w-px bg-border" />
                
                {/* Timeline dot */}
                <div className="absolute left-0 top-2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />

                <div className="bg-muted/30 rounded-xl p-6 border border-border hover:border-violet-500/30 transition-colors">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Briefcase className="w-4 h-4 text-violet-500" />
                    <span className="text-sm text-muted-foreground">{exp.company}</span>
                    <span className="text-muted-foreground">•</span>
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{exp.title}</h3>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* Education Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-gradient">Education</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              My academic background and achievements
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            {education.map((edu, index) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-r from-violet-500/5 to-fuchsia-500/5 rounded-xl p-8 border border-violet-500/20"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4" />
                  {edu.period}
                </div>
                <p className="text-muted-foreground">{edu.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
