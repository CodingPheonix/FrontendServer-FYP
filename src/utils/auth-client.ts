import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"
});

export const { signIn, signUp, signOut, useSession } = authClient;

export interface SocialAuthResult {
  success: boolean;
  error?: string;
}

export function buildGoogleCallbackUrl(callbackPath: string = "/plantscan", origin?: string): string {
  const baseOrigin = origin ?? (typeof window !== "undefined" ? window.location.origin : "http://localhost:5173");
  const normalizedPath = callbackPath.startsWith("/") ? callbackPath : `/${callbackPath}`;
  return `${baseOrigin.replace(/\/+$/, "")}${normalizedPath}`;
}

export async function requestGoogleSignIn(
  callbackPath: string = "/plantscan",
  signInFn: typeof authClient.signIn.social = authClient.signIn.social,
  origin?: string
): Promise<SocialAuthResult> {
  try {
    const callbackURL = buildGoogleCallbackUrl(callbackPath, origin);
    const { error } = await signInFn({
      provider: "google",
      callbackURL
    });

    if (error) {
      return { success: false, error: error.message || "Google sign-in failed" };
    }

    return { success: true };
  } catch (err: any) {
    return { success: false, error: err?.message || "An error occurred during Google sign-in" };
  }
}
