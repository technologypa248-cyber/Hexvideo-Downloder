import { Header } from '@/components/layout/header';
import { UrlAnalyzer } from '@/components/home/url-analyzer';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4">
          <UrlAnalyzer />
        </div>
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MediaSwift. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
