"use client";

import { motion } from "framer-motion";
import { Code2, Server, Database, Wrench, Cloud, Smartphone } from "lucide-react";

import { Progress } from "@/components/ui/progress";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const skillCategories = [
  {
    title: "Frontend",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React / Next.js", proficiency: 95 },
      { name: "TypeScript", proficiency: 90 },
      { name: "Tailwind CSS", proficiency: 95 },
      { name: "Vue.js", proficiency: 75 },
      { name: "HTML / CSS", proficiency: 98 },
    ],
  },
  {
    title: "Backend",
    icon: Server,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", proficiency: 90 },
      { name: "Python", proficiency: 80 },
      { name: "PHP / Laravel", proficiency: 85 },
      { name: "Express.js", proficiency: 88 },
      { name: "REST APIs", proficiency: 92 },
    ],
  },
  {
    title: "Database",
    icon: Database,
    color: "from-orange-500 to-amber-500",
    skills: [
      { name: "MySQL", proficiency: 88 },
      { name: "PostgreSQL", proficiency: 85 },
      { name: "MongoDB", proficiency: 82 },
      { name: "Redis", proficiency: 75 },
      { name: "Prisma ORM", proficiency: 90 },
    ],
  },
  {
    title: "DevOps",
    icon: Cloud,
    color: "from-purple-500 to-violet-500",
    skills: [
      { name: "Docker", proficiency: 80 },
      { name: "AWS", proficiency: 75 },
      { name: "Vercel", proficiency: 92 },
      { name: "CI/CD", proficiency: 85 },
      { name: "Linux", proficiency: 82 },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    color: "from-pink-500 to-rose-500",
    skills: [
      { name: "Git / GitHub", proficiency: 95 },
      { name: "VS Code", proficiency: 98 },
      { name: "Figma", proficiency: 78 },
      { name: "Postman", proficiency: 88 },
      { name: "Jira", proficiency: 80 },
    ],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    color: "from-violet-500 to-fuchsia-500",
    skills: [
      { name: "React Native", proficiency: 75 },
      { name: "Flutter", proficiency: 60 },
      { name: "PWA", proficiency: 88 },
      { name: "Responsive Design", proficiency: 95 },
    ],
  },
];

function SkillBar({ name, proficiency }: { name: string; proficiency: number }) {
  return (
    <motion.div
      variants={fadeInUp}
      className="space-y-2"
    >
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-sm text-muted-foreground">{proficiency}%</span>
      </div>
      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        />
      </div>
    </motion.div>
  );
}

export default function SkillsPage() {
  return (
    <div className="min-h-screen py-20 md:py-32">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            My <span className="text-gradient">Skills</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
            across various technologies and tools.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              className="group relative bg-card rounded-2xl border border-border p-6 hover:border-violet-500/30 transition-all"
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl font-semibold">{category.title}</h2>
              </div>

              {/* Skills List */}
              <motion.div
                className="space-y-4"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {category.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    proficiency={skill.proficiency}
                  />
                ))}
              </motion.div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/0 via-violet-500/5 to-fuchsia-500/0 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I&apos;m always expanding my skill set and staying up-to-date with the
            latest technologies. Currently exploring AI/ML integration and
            advanced animation techniques.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
