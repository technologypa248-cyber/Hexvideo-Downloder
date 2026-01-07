export interface MediaDetails {
  id: string;
  type: 'video' | 'playlist';
  url: string;
  title: string;
  author: string;
  thumbnailUrl: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  thumbnailHint: string;
}

export interface VideoDetails extends MediaDetails {
  type: 'video';
  description: string;
}

export interface PlaylistItem {
  id: string;
  title: string;
  duration: string;
  thumbnailUrl: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  thumbnailHint: string;
}

export interface PlaylistDetails extends MediaDetails {
  type: 'playlist';
  videoCount: number;
  videos: PlaylistItem[];
}

export type AnalysisResult = VideoDetails | PlaylistDetails | null;
