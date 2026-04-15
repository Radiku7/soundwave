import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { LogIn, Music } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../hooks/use-auth";

export default function Login() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      void navigate({ to: "/" });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div
      data-ocid="login.page"
      className="flex flex-col items-center justify-center min-h-[60vh] px-4"
    >
      <div className="w-full max-w-sm bg-card border border-border rounded-2xl p-8 shadow-elevated flex flex-col items-center gap-6 text-center">
        <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center shadow-elevated">
          <Music className="w-7 h-7 text-primary-foreground" />
        </div>

        <div>
          <h1 className="font-display font-bold text-2xl text-foreground">
            Welcome to Soundwave
          </h1>
          <p className="text-muted-foreground text-sm mt-2">
            Log in with Internet Identity to upload music, like tracks, and
            leave comments.
          </p>
        </div>

        <Button
          data-ocid="login.login_button"
          className="w-full gap-2 bg-primary hover:bg-primary/90 h-11"
          onClick={login}
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="animate-pulse-play">Connecting...</span>
          ) : (
            <>
              <LogIn className="w-4 h-4" />
              Log in with Internet Identity
            </>
          )}
        </Button>

        <p className="text-muted-foreground text-xs">
          Internet Identity is a secure, privacy-preserving authentication
          system built on the Internet Computer.
        </p>
      </div>
    </div>
  );
}
