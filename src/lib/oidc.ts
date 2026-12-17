import {
  authorizationCodeGrant,
  buildAuthorizationUrl,
  calculatePKCECodeChallenge,
  Configuration,
  type IDToken,
  randomNonce,
  randomPKCECodeVerifier,
  randomState,
} from "openid-client";

import { dev } from "$app/environment";

/**
 * BARQ!'s identity provider. A browser app is a public client: it has no secret, so
 * openid-client uses no client authentication and PKCE proves the code is ours.
 */
export const config = new Configuration(
  {
    authorization_endpoint: "https://auth.barq.app/oauth2/auth",
    issuer: "https://auth.barq.app",
    token_endpoint: "https://auth.barq.app/oauth2/token",
    userinfo_endpoint: "https://auth.barq.app/oauth2/userinfo",
  },
  "d80d3189-59b5-45a9-ade6-12ca26f74174",
);

/**
 * Must match a redirect URI registered for the client exactly, port included. `pnpm run dev`
 * serves on localhost:5173 (pinned in vite.config.ts), so you land back on your dev server.
 */
const REDIRECT_URI =
  dev ?
    "http://localhost:5173/callback"
  : "https://barq-oauth-demo-client.pages.dev/callback";

/** Survives the round trip to auth.barq.app, and is gone once the tab closes. */
const STORAGE_KEY = "barq-oidc-sign-in";

type PendingSignIn = { codeVerifier: string; nonce: string; state: string };

export type IdToken = IDToken & {
  name?: string;
  email?: string;
  picture?: string;
  preferred_username?: string;
  "barq:spoken_languages"?: string[];
  "barq:genders"?: string[];
};

/** Step 1: send the user to BARQ! to sign in and consent. */
export async function startSignIn() {
  const pending: PendingSignIn = {
    codeVerifier: randomPKCECodeVerifier(),
    nonce: randomNonce(),
    state: randomState(),
  };
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(pending));

  const authUrl = buildAuthorizationUrl(config, {
    code_challenge: await calculatePKCECodeChallenge(pending.codeVerifier),
    code_challenge_method: "S256",
    nonce: pending.nonce,
    redirect_uri: REDIRECT_URI,
    response_type: "code",
    scope: "openid profile",
    state: pending.state,
  });
  globalThis.location.assign(authUrl);
}

/**
 * Step 2, on the redirect URI: check the response belongs to the sign-in we started, and
 * exchange the code (plus the PKCE verifier) for tokens at the token endpoint.
 */
export async function finishSignIn(currentUrl: URL): Promise<IdToken> {
  const stored = sessionStorage.getItem(STORAGE_KEY);
  sessionStorage.removeItem(STORAGE_KEY);
  if (!stored) {
    throw new Error("No sign-in in progress in this tab. Please start again.");
  }
  const pending = JSON.parse(stored) as PendingSignIn;

  const tokens = await authorizationCodeGrant(config, currentUrl, {
    expectedNonce: pending.nonce,
    expectedState: pending.state,
    idTokenExpected: true,
    pkceCodeVerifier: pending.codeVerifier,
  });

  // A real app would now keep tokens.access_token to call APIs; this demo only shows who
  // signed in. claims() is the ID token's payload, already checked by openid-client.
  return tokens.claims() as IdToken;
}
