import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  principal: string | null;
  login: () => void;
  logout: () => void;
}

export function useAuth(): AuthState {
  const { identity, isAuthenticated, isInitializing, login, clear } =
    useInternetIdentity();

  const principal =
    isAuthenticated && identity ? identity.getPrincipal().toText() : null;

  return {
    isAuthenticated,
    isLoading: isInitializing,
    principal,
    login,
    logout: clear,
  };
}
