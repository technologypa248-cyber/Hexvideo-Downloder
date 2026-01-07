import Image from 'next/image';
import { Video, Music, Image as ImageIcon, Download, List, Check } from 'lucide-react';

import type { FC } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { AnalysisResult, PlaylistDetails, PlaylistItem } from '@/lib/types';
import { AiSummary } from './ai-summary';
import { ScrollArea } from '../ui/scroll-area';

interface DownloadOptionsProps {
  result: AnalysisResult;
}

const renderVideoOptions = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <label className="text-sm font-medium">Quality / Format</label>
        <Select defaultValue="1080p">
          <SelectTrigger>
            <SelectValue placeholder="Select quality" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1080p">1080p (MP4)</SelectItem>
            <SelectItem value="720p">720p (MP4)</SelectItem>
            <SelectItem value="480p">480p (MP4)</SelectItem>
            <SelectItem value="1080p-webm">1080p (WEBM)</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    <Button className="w-full md:w-auto">
      <Download />
      Download Video
    </Button>
  </div>
);

const renderAudioOptions = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div className="space-y-2">
        <label className="text-sm font-medium">Format</label>
        <Select defaultValue="mp3">
          <SelectTrigger>
            <SelectValue placeholder="Select format" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mp3">MP3</SelectItem>
            <SelectItem value="m4a">M4A</SelectItem>
            <SelectItem value="wav">WAV</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Bitrate</label>
        <Select defaultValue="192">
          <SelectTrigger>
            <SelectValue placeholder="Select bitrate" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="320">320kbps</SelectItem>
            <SelectItem value="192">192kbps</SelectItem>
            <SelectItem value="128">128kbps</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
    <Button className="w-full md:w-auto">
      <Download />
      Extract Audio
    </Button>
  </div>
);

const renderThumbnailOptions = () => (
  <div className="space-y-4">
    <p className="text-sm text-muted-foreground">Download the highest quality thumbnail available.</p>
    <Button className="w-full md:w-auto">
      <Download />
      Download Thumbnail
    </Button>
  </div>
);

const PlaylistItemCard: FC<{ item: PlaylistItem }> = ({ item }) => (
    <div className="flex items-center gap-4 rounded-lg p-2 hover:bg-muted">
        <div className="flex-shrink-0">
            <Image
                src={item.thumbnailUrl}
                alt={`Thumbnail for ${item.title}`}
                width={item.thumbnailWidth}
                height={item.thumbnailHeight}
                className="aspect-video w-24 rounded-md object-cover"
                data-ai-hint={item.thumbnailHint}
            />
        </div>
        <div className="flex-1 overflow-hidden">
            <p className="truncate font-medium">{item.title}</p>
            <p className="text-sm text-muted-foreground">{item.duration}</p>
        </div>
        <Button variant="ghost" size="icon" className="group">
            <Check className="text-transparent group-hover:text-primary" />
        </Button>
    </div>
);


const renderPlaylistOptions = (result: PlaylistDetails) => (
    <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="font-headline text-lg font-semibold">Playlist Videos ({result.videoCount})</h4>
            <Button>
                <Download />
                Download Selected (ZIP)
            </Button>
        </div>
        <Card>
            <CardContent className="p-2">
                <ScrollArea className="h-[400px]">
                    <div className="space-y-1 p-2">
                        {result.videos.map((item) => (
                            <PlaylistItemCard key={item.id} item={item} />
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    </div>
);

export const DownloadOptions: FC<DownloadOptionsProps> = ({ result }) => {
  if (!result) return null;

  const isPlaylist = result.type === 'playlist';

  return (
    <Card className="overflow-hidden shadow-xl shadow-primary/5">
      <div className="grid grid-cols-1 md:grid-cols-3">
        <div className="col-span-1 p-2 md:p-4">
          <Image
            src={result.thumbnailUrl}
            alt={`Thumbnail for ${result.title}`}
            width={result.thumbnailWidth}
            height={result.thumbnailHeight}
            className="aspect-video w-full rounded-lg object-cover"
            priority
            data-ai-hint={result.thumbnailHint}
          />
        </div>
        <div className="col-span-1 p-4 pt-0 md:col-span-2 md:pt-4">
          <CardHeader className="p-0">
            <CardTitle className="font-headline text-2xl">{result.title}</CardTitle>
            <CardDescription>{result.author}</CardDescription>
          </CardHeader>
          <CardContent className="mt-4 p-0">
            {result.type === 'video' && (
              <p className="text-sm text-muted-foreground">{result.description}</p>
            )}
          </CardContent>
        </div>
      </div>
      <Separator />
      <div className="p-6">
        <Tabs defaultValue={isPlaylist ? 'playlist' : 'video'}>
          <TabsList className="grid w-full grid-cols-3 md:w-auto md:grid-cols-none">
            {isPlaylist && <TabsTrigger value="playlist"><List /> Playlist</TabsTrigger>}
            {!isPlaylist && <TabsTrigger value="video"><Video /> Video</TabsTrigger>}
            <TabsTrigger value="audio"><Music /> Audio</TabsTrigger>
            <TabsTrigger value="thumbnail"><ImageIcon /> Thumbnail</TabsTrigger>
          </TabsList>

          {isPlaylist && (
            <TabsContent value="playlist" className="mt-6">
              {renderPlaylistOptions(result as PlaylistDetails)}
            </TabsContent>
          )}
          {!isPlaylist && (
            <TabsContent value="video" className="mt-6">
              {renderVideoOptions()}
            </TabsContent>
          )}

          <TabsContent value="audio" className="mt-6">
            {renderAudioOptions()}
          </TabsContent>
          <TabsContent value="thumbnail" className="mt-6">
            {renderThumbnailOptions()}
          </TabsContent>
        </Tabs>
        {!isPlaylist && result.type === 'video' && (
          <>
            <Separator className="my-6" />
            <AiSummary videoUrl={result.url} />
          </>
        )}
      </div>
    </Card>
  );
};
