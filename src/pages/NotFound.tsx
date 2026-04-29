import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-hero text-center px-4">
      <Logo />
      <div className="font-mono text-7xl font-bold text-primary mt-8 mb-2">404</div>
      <h1 className="text-2xl font-bold mb-2">Page not found</h1>
      <p className="text-muted-foreground mb-6">This route doesn't exist (yet).</p>
      <Button asChild className="bg-gradient-primary text-primary-foreground hover:opacity-90">
        <Link to="/">Back to home</Link>
      </Button>
    </div>
  );
}
