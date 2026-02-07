"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Share2, Twitter, Facebook, Linkedin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  readTime: string;
  createdAt: string;
  author: {
    name: string;
    image: string;
  };
};

export default function BlogPostClient({ post }: { post: BlogPost }) {
  return (
    <div className="min-h-screen py-20 md:py-32">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-fuchsia-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8">
        <motion.article
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Back Button */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-10">
            <Badge className="mb-4">{post.category}</Badge>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {post.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              {post.excerpt}
            </p>

            {/* Author & Meta */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white">
                    {post.author.name[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{post.author.name}</p>
                  <p className="text-sm text-muted-foreground">Author</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
            </div>
          </header>

          {/* Featured Image Placeholder */}
          <div className="relative h-64 md:h-96 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-2xl mb-10 overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl font-bold text-gradient opacity-30">
                {post.title[0]}
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-lg dark:prose-invert max-w-none mb-10">
            <div
              className="space-y-4"
              dangerouslySetInnerHTML={{
                __html: post.content
                  .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mt-8 mb-4">$1</h1>')
                  .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mt-8 mb-4">$1</h2>')
                  .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mt-6 mb-3">$1</h3>')
                  .replace(/^\- \*\*(.*?)\*\*: (.*$)/gim, '<li class="ml-4"><strong>$1:</strong> $2</li>')
                  .replace(/^1\. \*\*(.*?)\*\* - (.*$)/gim, '<li class="ml-4"><strong>$1</strong> - $2</li>')
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/\n\n/g, '</p><p class="text-muted-foreground leading-relaxed">')
                  .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-muted p-4 rounded-lg overflow-x-auto my-4"><code>$2</code></pre>')
              }}
            />
          </div>

          <Separator className="my-10" />

          {/* Share */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Share this article:</span>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" className="hover:text-[#1DA1F2]">
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-[#4267B2]">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="ghost" size="icon" className="hover:text-[#0A66C2]">
                  <Linkedin className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <Button asChild variant="outline">
              <Link href="/blog">
                <ArrowLeft className="mr-2 w-4 h-4" />
                Back to All Posts
              </Link>
            </Button>
          </div>
        </motion.article>
      </div>
    </div>
  );
}
