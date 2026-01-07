'use client';

import { useState, useEffect } from 'react';
import { Download, Link, LoaderCircle, Music, Video, List } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';

type DownloadType = 'video' | 'audio' | 'playlist';

export function Downloader() {
  const [url, setUrl] = useState('');
  const [downloadType, setDownloadType] = useState<DownloadType>('video');
  const [isProcessing, setIsProcessing] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);

  const handleDownload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;

    setIsProcessing(true);
    setDownloadProgress(0);
  };
  
  useEffect(() => {
    if (downloadProgress === null) return;

    if (downloadProgress < 100) {
      const interval = setInterval(() => {
        setDownloadProgress(prev => {
          if (prev === null) return null;
          const next = prev + Math.random() * 20;
          return next > 100 ? 100 : next;
        });
      }, 500);

      return () => clearInterval(interval);
    } else {
      setTimeout(() => {
        setIsProcessing(false);
        // Keep progress at 100 for a bit before resetting
        setTimeout(() => setDownloadProgress(null), 2000);
      }, 1000);
    }
  }, [downloadProgress]);

  const resetDownload = () => {
    setDownloadProgress(null);
    setIsProcessing(false);
  }

  const renderVideoOptions = () => (
    <div className="space-y-4">
      <Label htmlFor="video-quality">Quality</Label>
      <Select defaultValue="1080p">
        <SelectTrigger id="video-quality">
          <SelectValue placeholder="Select quality" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="best">Best</SelectItem>
          <SelectItem value="4k">2160p (4K)</SelectItem>
          <SelectItem value="2k">1440p (2K)</SelectItem>
          <SelectItem value="1080p">1080p</SelectItem>
          <SelectItem value="720p">720p</SelectItem>
          <SelectItem value="480p">480p</SelectItem>
          <SelectItem value="360p">360p</SelectItem>
          <SelectItem value="240p">240p</SelectItem>
          <SelectItem value="144p">144p</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );

  const renderAudioOptions = () => (
    <div className="space-y-4">
      <Label htmlFor="audio-format">Format</Label>
      <Select defaultValue="mp3">
        <SelectTrigger id="audio-format">
          <SelectValue placeholder="Select format" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="mp3">MP3</SelectItem>
          <SelectItem value="m4a">M4A</SelectItem>
          <SelectItem value="wav">WAV</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
  
  const renderPlaylistOptions = () => (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">Download all videos in the playlist as a single ZIP file.</p>
       {renderVideoOptions()}
    </div>
  );


  return (
    <div className="mx-auto max-w-2xl">
      <Card className="shadow-2xl shadow-primary/10">
        <CardHeader>
          <CardTitle className="font-headline text-center text-2xl md:text-3xl">
            Video & Audio Downloader
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleDownload} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="url-input">Video or Playlist URL</Label>
              <div className="relative">
                <Link className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="url-input"
                  type="url"
                  placeholder="Paste a link..."
                  className="h-12 rounded-full bg-input/50 pl-10 text-base"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  disabled={isProcessing}
                />
              </div>
            </div>

            <Tabs 
              defaultValue={downloadType} 
              onValueChange={(value) => setDownloadType(value as DownloadType)}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="video"><Video /> Video</TabsTrigger>
                <TabsTrigger value="audio"><Music /> Audio</TabsTrigger>
                <TabsTrigger value="playlist"><List /> Playlist</TabsTrigger>
              </TabsList>
              <TabsContent value="video" className="mt-6">
                {renderVideoOptions()}
              </TabsContent>
              <TabsContent value="audio" className="mt-6">
                {renderAudioOptions()}
              </TabsContent>
              <TabsContent value="playlist" className="mt-6">
                {renderPlaylistOptions()}
              </TabsContent>
            </Tabs>

            {downloadProgress !== null ? (
               <div className="space-y-4 pt-4 text-center">
                  <Progress value={downloadProgress} />
                  <p className="text-sm text-muted-foreground">
                    {downloadProgress < 100 ? `Downloading... ${Math.round(downloadProgress)}%` : 'Download Complete!'}
                  </p>
                  {downloadProgress === 100 && (
                     <Button onClick={resetDownload} variant="secondary">Start New Download</Button>
                  )}
               </div>
            ) : (
              <Button type="submit" size="lg" disabled={!url || isProcessing} className="w-full h-12 rounded-full text-base">
                {isProcessing ? (
                  <LoaderCircle className="animate-spin" />
                ) : (
                  <Download />
                )}
                <span>Download</span>
              </Button>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
