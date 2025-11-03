
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, GraduationCap, LogOut, User } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useUser, useAuth } from "@/firebase";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Skeleton } from "./ui/skeleton";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/drives", label: "Drives" },
  { href: "/recruiters", label: "Recruiters" },
  { href: "/announcements", label: "Announcements" },
  { href: "/resources", label: "Resources" },
  { href: "/hub", label: "Office" },
  { href: "/qbank", label: "Questions" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/');
  };

  const renderNavLinks = (isMobile = false) => {
    const navLinks = navItems.map((item) => (
      <Link
        key={isMobile ? `mobile-${item.href}` : item.href}
        href={item.href}
        onClick={() => isMobile && setIsOpen(false)}
        className={cn(
          "font-medium transition-colors flex-shrink-0",
          isMobile
            ? `text-lg py-2 ${pathname === item.href ? "text-primary" : "text-white/80 hover:text-white"}`
            : `text-white hover:text-white/80 px-3 py-1 rounded-md ${pathname === item.href ? "bg-white text-blue-900" : ""}`
        )}
      >
        {item.label}
      </Link>
    ));

    if (isMobile) {
      return <nav className="flex flex-col space-y-4 pt-2">{navLinks}</nav>;
    }
    
    // Duplicate for marquee effect, ensuring unique keys
    const duplicatedNavLinks = navItems.map((item) => (
        <Link
          key={`marquee-${item.href}`}
          href={item.href}
          className={cn(
            "font-medium transition-colors flex-shrink-0",
            `text-white hover:text-white/80 px-3 py-1 rounded-md ${pathname === item.href ? "bg-white text-blue-900" : ""}`
          )}
        >
          {item.label}
        </Link>
      ));

    return (
       <div className="relative w-full overflow-hidden">
        <div className="flex animate-marquee space-x-6">
           {[...navLinks, ...duplicatedNavLinks]}
        </div>
      </div>
    );
  }

  const renderUserAuth = (isMobile = false) => {
    if (isUserLoading) {
      return <Skeleton className={cn("h-10", isMobile ? "w-full" : "w-24")} />;
    }

    if (user) {
      const fallbackName = (user.email || 'U').charAt(0).toUpperCase();
      const mobileClass = isMobile ? "w-full justify-start" : "";

      return (
        <div className={cn("flex gap-2", { "flex-col space-y-2": isMobile })}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={`relative h-10 rounded-full ${mobileClass}`}>
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.photoURL || ''} alt="User avatar" />
                  <AvatarFallback>{fallbackName}</AvatarFallback>
                </Avatar>
                {isMobile && <span className="ml-2 font-semibold">{user.email}</span>}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">My Account</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {user.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/profile"><User className="mr-2 h-4 w-4" />Profile</Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      );
    }

    return (
      <div className={cn("flex items-center space-x-2", { "flex-col space-y-2 w-full": isMobile })}>
         <Button variant={isMobile ? 'outline' : 'ghost'} asChild className={isMobile ? 'w-full' : ''}>
          <Link href="/login" onClick={() => isMobile && setIsOpen(false)}>Login</Link>
        </Button>
        <Button className={cn("bg-red-600 hover:bg-red-700", isMobile && "w-full")} asChild>
          <Link href="/signup" onClick={() => isMobile && setIsOpen(false)}>Sign Up</Link>
        </Button>
      </div>
    );
  };


  return (
    <header className="sticky top-0 z-50 w-full bg-primary text-white shadow-md">
      <div className="container mx-auto flex flex-col h-40 items-center justify-center px-4 text-center">
        <Link href="/" className="flex flex-col items-center space-y-2">
          <Image 
            src="https://tjohncollege.com/assets/tlogo.jpg" 
            alt="T.John Logo" 
            width={300} 
            height={150} 
            className="object-contain" 
            priority
          />
          <div>
            <h1 className="text-xl font-bold text-white">TJIT Placement Hub</h1>
            <p className="text-xs text-white/80">Building Careers, Shaping Futures</p>
          </div>
        </Link>
      </div>

       <div className="w-full bg-blue-900/50">
          <div className="container mx-auto flex h-14 items-center justify-between px-4">
               <div className="flex items-center">
                <GraduationCap className="h-6 w-6 text-white mr-4 flex-shrink-0" />
              </div>
              <div className="flex-1 overflow-hidden hidden md:block">
                {renderNavLinks(false)}
              </div>

              <div className="flex items-center md:hidden flex-1 justify-end">
                <Sheet open={isOpen} onOpenChange={setIsOpen}>
                  <SheetTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-white hover:bg-transparent hover:text-white/80"
                    >
                      <Menu className="h-6 w-6" />
                      <span className="sr-only">Toggle Menu</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="bg-primary text-white border-r-white/20 pt-12 w-[80vw] flex flex-col">
                      {renderNavLinks(true)}
                      <div className="border-t border-white/20 mt-auto pt-6 flex flex-col space-y-4">
                        {renderUserAuth(true)}
                      </div>
                  </SheetContent>
                </Sheet>
              </div>

            <div className="hidden md:flex items-center space-x-2 pl-4">
                {renderUserAuth(false)}
            </div>
        </div>
      </div>
    </header>
  );
}
