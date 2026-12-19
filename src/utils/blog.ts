import { getCollection, type CollectionEntry } from 'astro:content';
import { blogTracks, type BlogCategory } from '../data/site';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function filterByCategory(posts: BlogPost[], category?: BlogCategory | 'all') {
  if (!category || category === 'all') return posts;
  return posts.filter((post) => post.data.category === category);
}

export function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 220));
  return `${minutes} min read`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function categoryLabel(category: BlogCategory): string {
  return blogTracks.find((track) => track.id === category)?.label ?? category;
}
