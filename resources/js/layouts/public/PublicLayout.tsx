import { Link } from '@inertiajs/react';
import { LayoutGrid, Heart, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import MovieLogo from '@/components/movie-logo';

type Props = {
    children: React.ReactNode;
};

export default function PublicLayout({ children }: Props) {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Header */}
            <header className="border-b">
                <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                    {/* Mobile Menu */}
                    <div className="md:hidden">
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="w-64">
                                <SheetHeader>
                                    <SheetTitle className="sr-only">Navigation</SheetTitle>
                                    <div className="flex items-center space-x-2">
                                        <MovieLogo />
                                    </div>
                                </SheetHeader>
                                <div className="flex flex-col space-y-4 mt-6">
                                    <Link href="/movies" className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded">
                                        <LayoutGrid className="h-4 w-4" />
                                        <span>Movies</span>
                                    </Link>
                                    <Link href="/favorites" className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded">
                                        <Heart className="h-4 w-4" />
                                        <span>Favorites</span>
                                    </Link>
                                </div>
                            </SheetContent>
                        </Sheet>
                    </div>

                    {/* Logo - hidden on mobile due to menu */}
                    <div className="hidden md:block">
                        <Link href="/" className="flex items-center space-x-2">
                            <MovieLogo />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-6">
                        <Link href="/movies" className="flex items-center space-x-1 hover:text-blue-600">
                            <LayoutGrid className="h-4 w-4" />
                            <span>Movies</span>
                        </Link>
                        <Link href="/favorites" className="flex items-center space-x-1 hover:text-blue-600">
                            <Heart className="h-4 w-4" />
                            <span>Favorites</span>
                        </Link>
                    </nav>

                    {/* Auth Links - only show if not using this for public pages */}
                    <div className="flex items-center space-x-2">
                        <Link href="/auth/google">
                            <Button variant="outline" size="sm">
                                <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                </svg>
                                Sign in with Google
                            </Button>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer */}
            <footer className="border-t py-6">
                <div className="container mx-auto px-4 text-center text-sm text-gray-500">
                    <p>© {new Date().getFullYear()} CineDB. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}