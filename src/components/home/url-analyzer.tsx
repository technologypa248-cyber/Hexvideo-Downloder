'use client';

import { useState } from 'react';
import { Link, LoaderCircle, Search } from 'lucide-react';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { DownloadOptions } from './download-options';
import type { AnalysisResult, VideoDetails, PlaylistDetails } from '@/lib/types';
import { Skeleton } from '../ui/skeleton';

const MOCK_VIDEO: VideoDetails = {
    id: 'vid1',
    type: 'video',
    url: 'https://example.com/video',
    title: 'The Ultimate Guide to Next.js 14',
    author: 'Modern Web Dev',
    description: 'Explore the new features of Next.js 14 including Server Actions, Partial Prerendering, and more. A comprehensive tutorial for beginners and experts alike.',
    thumbnailUrl: 'https://picsum.photos/seed/mediaswift1/1280/720',
    thumbnailWidth: 1280,
    thumbnailHeight: 720,
    thumbnailHint: 'tech tutorial'
};

const MOCK_PLAYLIST: PlaylistDetails = {
    id: 'pl1',
    type: 'playlist',
    url: 'https://example.com/playlist',
    title: 'Chill Lo-fi Beats to Code/Relax to',
    author: 'Lofi Girl',
    videoCount: 20,
    thumbnailUrl: 'https://picsum.photos/seed/mediaswift2/480/360',
    thumbnailWidth: 480,
    thumbnailHeight: 360,
    thumbnailHint: 'music playlist',
    videos: Array.from({ length: 20 }, (_, i) => ({
        id: `plv${i+1}`,
        title: `Beat Session ${i+1}`,
        duration: `${Math.floor(Math.random() * 3) + 2}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
        thumbnailUrl: `https://picsum.photos/seed/playlistitem${i}/160/90`,
        thumbnailWidth: 160,
        thumbnailHeight: 90,
        thumbnailHint: 'lofi music'
    }))
};

export function UrlAnalyzer() {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult>(null);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsLoading(true);
    setResult(null);

    // Simulate API call to analyze URL
    setTimeout(() => {
        if (url.includes('playlist')) {
            setResult(MOCK_PLAYLIST);
        } else {
            setResult(MOCK_VIDEO);
        }
        setIsLoading(false);
    }, 1500);
  };
  
  return (
    <div className="mx-auto max-w-4xl space-y-8 pb-16">
      <div className="rounded-xl border bg-card/80 p-6 shadow-lg backdrop-blur-sm">
        <h2 className="font-headline text-xl font-semibold text-center text-foreground">Analyze any Video or Playlist URL</h2>
        <p className="text-muted-foreground text-center mt-2 mb-6">Paste a link to get started and unlock download options.</p>
        <form onSubmit={handleAnalyze} className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-grow">
                <Link className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                    type="url"
                    placeholder="e.g., https://... (try typing 'playlist')"
                    className="pl-10 h-12 text-base rounded-full"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                />
            </div>
            <Button type="submit" size="lg" disabled={isLoading || !url} className="h-12 rounded-full">
                {isLoading ? (
                    <LoaderCircle className="animate-spin" />
                ) : (
                    <Search />
                )}
                <span>Analyze</span>
            </Button>
        </form>
      </div>

      {isLoading && (
        <div className="space-y-4 rounded-xl border bg-card/80 p-4 shadow-lg backdrop-blur-sm">
            <div className="flex space-x-4 animate-pulse">
                <Skeleton className="h-28 w-48 rounded-lg" />
                <div className="space-y-2 flex-1 pt-2">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                    <Skeleton className="h-4 w-full mt-4" />
                    <Skeleton className="h-4 w-4/5" />
                </div>
            </div>
            <Skeleton className="h-12 w-full mt-4" />
        </div>
      )}

      {result && (
        <div className="transition-opacity duration-500 animate-in fade-in">
          <DownloadOptions result={result} />
        </div>
      )}
    </div>
  );
}
