import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  LogIn,
  LogOut,
  Music,
  Search,
  Shield,
  Upload,
  User,
} from "lucide-react";
import { type FormEvent, type ReactNode, useEffect, useState } from "react";
import { useAuth } from "../hooks/use-auth";
import { useBackend } from "../hooks/use-backend";
import { MusicPlayer } from "./MusicPlayer";

interface LayoutProps {
  children: ReactNode;
}

function NavItem({
  to,
  ocid,
  children,
  className,
}: {
  to: string;
  ocid: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      data-ocid={ocid}
      activeProps={{ className: "bg-muted text-foreground" }}
      inactiveProps={{
        className:
          "text-muted-foreground hover:text-foreground hover:bg-muted/50",
      }}
      className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex items-center gap-1.5 ${className ?? ""}`}
    >
      {children}
    </Link>
  );
}

export function Layout({ children }: LayoutProps) {
  const { isAuthenticated, isLoading, login, logout } = useAuth();
  const { actor, isFetching: actorLoading } = useBackend();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isAdminUser, setIsAdminUser] = useState(false);

  // Check admin status once actor is ready, only when authenticated
  useEffect(() => {
    if (!isAuthenticated || !actor || actorLoading) {
      setIsAdminUser(false);
      return;
    }
    void actor
      .isCallerAdmin()
      .then(setIsAdminUser)
      .catch(() => setIsAdminUser(false));
  }, [isAuthenticated, actor, actorLoading]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      void navigate({ to: "/", search: { q: searchQuery.trim() } });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-subtle">
        <div className="max-w-screen-xl mx-auto px-4 h-16 flex items-center gap-4">
          {/* Logo */}
          <Link
            to="/"
            data-ocid="nav.logo_link"
            className="flex items-center gap-2 flex-shrink-0 group"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shadow-elevated">
              <Music className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground text-lg hidden sm:block waveform-accent">
              Soundwave
            </span>
          </Link>

          {/* Search */}
          <form onSubmit={handleSearch} className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <Input
                data-ocid="nav.search_input"
                type="search"
                placeholder="Search songs, artists..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-muted/60 border-border focus:border-primary/60 h-9 text-sm"
              />
            </div>
          </form>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            <NavItem to="/" ocid="nav.home_link">
              Home
            </NavItem>

            {isAuthenticated && (
              <>
                <NavItem to="/upload" ocid="nav.upload_link">
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                </NavItem>
                <NavItem to="/profile" ocid="nav.profile_link">
                  <User className="w-3.5 h-3.5" />
                  Profile
                </NavItem>
                {isAdminUser && (
                  <NavItem to="/admin" ocid="nav.admin_link">
                    <Shield className="w-3.5 h-3.5" />
                    Admin
                  </NavItem>
                )}
              </>
            )}
          </nav>

          {/* Auth Button */}
          <div className="flex-shrink-0">
            {isLoading ? (
              <div className="w-20 h-8 rounded-md bg-muted animate-pulse-play" />
            ) : isAuthenticated ? (
              <Button
                data-ocid="nav.logout_button"
                variant="ghost"
                size="sm"
                onClick={logout}
                className="gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:block">Log out</span>
              </Button>
            ) : (
              <Button
                data-ocid="nav.login_button"
                size="sm"
                onClick={login}
                className="gap-1.5 bg-primary hover:bg-primary/90"
              >
                <LogIn className="w-3.5 h-3.5" />
                Log in
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Nav Row */}
        {isAuthenticated && (
          <div className="md:hidden flex items-center gap-1 px-4 pb-2 border-t border-border/50 pt-2">
            <Link
              to="/upload"
              data-ocid="mobile-nav.upload_link"
              activeProps={{ className: "bg-muted text-foreground" }}
              inactiveProps={{
                className: "text-muted-foreground hover:text-foreground",
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
            >
              <Upload className="w-3 h-3" />
              Upload
            </Link>
            <Link
              to="/profile"
              data-ocid="mobile-nav.profile_link"
              activeProps={{ className: "bg-muted text-foreground" }}
              inactiveProps={{
                className: "text-muted-foreground hover:text-foreground",
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
            >
              <User className="w-3 h-3" />
              Profile
            </Link>
            {isAdminUser && (
              <Link
                to="/admin"
                data-ocid="mobile-nav.admin_link"
                activeProps={{ className: "bg-muted text-foreground" }}
                inactiveProps={{
                  className: "text-muted-foreground hover:text-foreground",
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
              >
                <Shield className="w-3 h-3" />
                Admin
              </Link>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-24">{children}</main>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-6 pb-28">
        <div className="max-w-screen-xl mx-auto px-4 text-center text-muted-foreground text-sm">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </footer>

      {/* Floating Music Player */}
      <MusicPlayer />
    </div>
  );
}
