import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { BLOG_POSTS, FEATURED_POST } from '@/features/journal/JournalData';
import { LATEST_JOURNAL } from '@/features/landing/HeroData';
import { Pill } from '@/components/ui/Badge';
import { Divider } from '@/components/ui/Divider';
import Link from 'next/link';

// Combine all posts to find the specific one by slug
const allPosts = [...BLOG_POSTS, FEATURED_POST, ...LATEST_JOURNAL];

interface PageProps {
  params: {
    slug: string;
  };
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = allPosts.find((p) => p.slug === params.slug);
  if (!post) {
    return { title: 'Post Not Found | Arpit Gupta' };
  }
  return {
    title: `${post.title} | Arpit Gupta`,
    description: post.excerpt,
  };
}

export default function JournalPostPage({ params }: PageProps) {
  const post = allPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <Container className="py-16 max-w-4xl mx-auto">
      <Link href="/journal" className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors mb-8 inline-block tracking-wider">
        ← BACK TO JOURNAL
      </Link>
      
      <div className="art-deco-card p-8 md:p-12 mb-12">
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <Pill active>{post.category}</Pill>
          <span className="text-sm font-light tracking-wider text-[var(--text-primary)]">{post.date}</span>
          <span className="text-[var(--border-primary)]">◈</span>
          <span className="text-sm font-light tracking-wider text-[var(--text-primary)]">{post.readTime}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-[var(--text-primary)] leading-tight">{post.title}</h1>
        
        <div className="text-5xl mb-8">
          {post.emoji}
        </div>
        
        <p className="text-lg md:text-xl text-[var(--text-primary)] opacity-90 leading-relaxed mb-8 italic border-l-4 border-[var(--border-primary)] pl-6">
          {post.excerpt}
        </p>
        
        <div className="flex flex-wrap gap-2 pt-6 border-t border-[var(--border-secondary)]">
          {post.tags.map((tag) => (
            <span key={tag} className="px-3 py-1 border border-[var(--border-secondary)] text-xs tracking-wider text-[var(--text-secondary)] rounded-sm">
              #{tag}
            </span>
          ))}
        </div>
      </div>
      
      <div className="prose prose-invert prose-lg max-w-none text-[var(--text-primary)]">
        <h2>Content Coming Soon</h2>
        <p>This is a placeholder body for the journal article: <strong>{post.title}</strong>.</p>
        <p>Since this portfolio is built as a static showcase, the actual markdown or rich text content body would be integrated here. Right now, this dynamic route is fully operational and catches all URL parameters for slugs to display this page.</p>
        <Divider />
      </div>
    </Container>
  );
}
