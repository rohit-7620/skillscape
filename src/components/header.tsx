import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { FileText, Home, LogIn } from 'lucide-react';
import { Separator } from './ui/separator';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container h-16 flex items-center justify-between mx-auto px-4 md:px-6">
        <Logo />
        <nav className="hidden md:flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center gap-2">
              <Home />
              Home
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/resume" className="flex items-center gap-2">
              <FileText />
              Resume Builder
            </Link>
          </Button>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Separator orientation='vertical' className='h-6' />
           <Button asChild>
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
