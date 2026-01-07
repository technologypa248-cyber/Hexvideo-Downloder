import { Header } from '@/components/layout/header';
import { Downloader } from '@/components/home/downloader';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Downloader />
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Hexvideo Downloader. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
