import { notFound } from "next/navigation";
import { Metadata } from "next";

import BlogPostClient from "./BlogPostClient";

// Sample blog posts data (will be replaced with database data)
const blogPosts = [
  {
    id: "1",
    slug: "building-modern-web-apps-nextjs",
    title: "Building Modern Web Applications with Next.js 14",
    excerpt: "Explore the latest features of Next.js 14 and learn how to build performant, SEO-friendly web applications with React Server Components.",
    content: `
# Building Modern Web Applications with Next.js 14

Next.js 14 brings exciting new features that make building web applications faster and more efficient than ever. In this article, we'll explore the key features and best practices.

## React Server Components

React Server Components (RSC) are a game-changer for application performance. They allow you to render components on the server, reducing the amount of JavaScript sent to the client.

### Benefits of RSC:
- **Reduced bundle size**: Components rendered on the server don't add to your JavaScript bundle
- **Improved performance**: Faster initial page loads and better Core Web Vitals
- **Direct database access**: Query your database directly from components without API routes

## App Router

The App Router introduces a new way to structure your application with:
- File-based routing with layouts
- Parallel routes for complex UIs
- Intercepting routes for modal patterns
- Error boundaries and loading states

## Server Actions

Server Actions enable you to mutate data on the server directly from your components:

\`\`\`typescript
async function createPost(formData: FormData) {
  'use server';
  
  const title = formData.get('title');
  await db.post.create({ data: { title } });
}
\`\`\`

## Best Practices

1. **Use Server Components by default** - Only add "use client" when necessary
2. **Implement proper caching** - Leverage ISR and static generation
3. **Optimize images** - Use the Next.js Image component
4. **Handle errors gracefully** - Use error.tsx files

## Conclusion

Next.js 14 provides powerful tools for building modern web applications. By following these best practices, you can create fast, scalable, and maintainable applications.
    `,
    image: "/blog/nextjs.jpg",
    category: "Development",
    readTime: "8 min read",
    createdAt: "2024-01-15",
    author: {
      name: "Developer",
      image: "/avatar.jpg",
    },
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  
  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.createdAt,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}
