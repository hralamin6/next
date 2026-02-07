"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight, Tag } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Sample blog posts data (will be replaced with database data)
const blogPosts = [
  {
    id: "1",
    slug: "building-modern-web-apps-nextjs",
    title: "Building Modern Web Applications with Next.js 14",
    excerpt: "Explore the latest features of Next.js 14 and learn how to build performant, SEO-friendly web applications with React Server Components.",
    image: "/blog/nextjs.jpg",
    category: "Development",
    readTime: "8 min read",
    createdAt: "2024-01-15",
    featured: true,
  },
  {
    id: "2",
    slug: "mastering-tailwind-css",
    title: "Mastering Tailwind CSS: Tips and Tricks",
    excerpt: "Discover advanced Tailwind CSS techniques to create beautiful, responsive designs faster than ever before.",
    image: "/blog/tailwind.jpg",
    category: "CSS",
    readTime: "6 min read",
    createdAt: "2024-01-10",
    featured: false,
  },
  {
    id: "3",
    slug: "typescript-best-practices",
    title: "TypeScript Best Practices for Large Scale Applications",
    excerpt: "Learn essential TypeScript patterns and practices that will help you build maintainable, type-safe applications.",
    image: "/blog/typescript.jpg",
    category: "TypeScript",
    readTime: "10 min read",
    createdAt: "2024-01-05",
    featured: true,
  },
  {
    id: "4",
    slug: "introduction-to-prisma-orm",
    title: "Introduction to Prisma ORM with MySQL",
    excerpt: "Get started with Prisma ORM and learn how to build type-safe database queries for your Next.js applications.",
    image: "/blog/prisma.jpg",
    category: "Database",
    readTime: "7 min read",
    createdAt: "2024-01-01",
    featured: false,
  },
  {
    id: "5",
    slug: "react-server-components-deep-dive",
    title: "React Server Components: A Deep Dive",
    excerpt: "Understanding React Server Components and how they change the way we think about rendering in React applications.",
    image: "/blog/rsc.jpg",
    category: "React",
    readTime: "12 min read",
    createdAt: "2023-12-28",
    featured: false,
  },
  {
    id: "6",
    slug: "authentication-nextauth-guide",
    title: "Complete Guide to Authentication with NextAuth.js",
    excerpt: "Implement secure authentication in your Next.js app using NextAuth.js with various providers and strategies.",
    image: "/blog/auth.jpg",
    category: "Security",
    readTime: "9 min read",
    createdAt: "2023-12-20",
    featured: false,
  },
];

const categories = ["All", "Development", "CSS", "TypeScript", "Database", "React", "Security"];

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = blogPosts.filter((post) => post.featured).slice(0, 2);

  return (
    <div className="min-h-screen py-20 md:py-32">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            My <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thoughts, tutorials, and insights about web development,
            design, and technology.
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          className="max-w-4xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search articles..."
              className="pl-12 h-14 text-lg bg-card"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap justify-center gap-2">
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
          </div>
        </motion.div>

        {/* Featured Posts */}
        {selectedCategory === "All" && searchQuery === "" && (
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <motion.article
                    className="group relative h-80 rounded-2xl overflow-hidden"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {/* Background Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/30 to-fuchsia-500/30" />
                    
                    {/* Content Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                      <Badge className="w-fit mb-4 bg-white/20 text-white border-0">
                        {post.category}
                      </Badge>
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-violet-300 transition-colors">
                        {post.title}
                      </h3>
                      <p className="text-white/80 line-clamp-2 mb-4">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-white/60">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {post.readTime}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {/* All Posts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {selectedCategory === "All" && searchQuery === "" && (
            <h2 className="text-2xl font-bold mb-6">All Articles</h2>
          )}
          
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">
                No articles found matching your criteria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group"
                >
                  <Link href={`/blog/${post.slug}`}>
                    <div className="bg-card rounded-2xl border border-border overflow-hidden hover:border-violet-500/30 transition-all">
                      {/* Image Placeholder */}
                      <div className="relative h-48 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Tag className="w-12 h-12 text-violet-500/30" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <Badge variant="secondary" className="mb-4">
                          {post.category}
                        </Badge>
                        <h3 className="text-xl font-semibold mb-2 line-clamp-2 group-hover:text-gradient transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
