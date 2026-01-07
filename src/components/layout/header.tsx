import { DownloadCloud } from 'lucide-react';
import type { FC } from 'react';

export const Header: FC = () => {
  return (
    <header className="py-8">
      <div className="container mx-auto flex items-center justify-center gap-3">
        <DownloadCloud className="size-8 text-primary" />
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Hexvideo Downloader
        </h1>
      </div>
    </header>
  );
};
