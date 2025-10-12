import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold">
              LP Builder
            </Link>
            <nav className="flex items-center gap-4">
              <Link href="/admin/templates">
                <Button variant="ghost">Templates</Button>
              </Link>
              <Link href="/admin/pages">
                <Button variant="ghost">Pages</Button>
              </Link>
              <Link href="/admin/settings">
                <Button variant="ghost">Settings</Button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-6xl font-bold mb-6">
            Landing Page Builder
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Extract landing page structures from any URL, customize with AI-powered templates,
            and publish beautiful pages in minutes.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/admin/templates">
              <Button size="lg" className="text-lg px-8">
                Get Started
              </Button>
            </Link>
            <Link href="/admin/pages">
              <Button size="lg" variant="outline" className="text-lg px-8">
                View Pages
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-5xl mx-auto">
            <div className="p-6 border rounded-lg">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-semibold mb-2">Extract Templates</h3>
              <p className="text-muted-foreground">
                Analyze any landing page and extract its structure with AI
              </p>
            </div>
            <div className="p-6 border rounded-lg">
              <div className="text-4xl mb-4">✏️</div>
              <h3 className="text-xl font-semibold mb-2">Customize Content</h3>
              <p className="text-muted-foreground">
                Edit text, images, and styles with an intuitive visual editor
              </p>
            </div>
            <div className="p-6 border rounded-lg">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold mb-2">Publish Instantly</h3>
              <p className="text-muted-foreground">
                Deploy your pages with custom URLs and track performance
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-6 text-center text-sm text-muted-foreground">
          © 2025 LP Builder. Built with Next.js, Prisma, and Claude AI.
        </div>
      </footer>
    </div>
  );
}
