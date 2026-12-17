# Sign in with BARQ! example client

A small, fully static web app that shows how to add **"Sign in with BARQ!"** to your own app
using OpenID Connect. It sends the user to the BARQ! identity provider at `auth.barq.app`, and
shows the profile claims from the ID token that comes back.

Live demo: <https://barq-oauth-demo-client.pages.dev>

It uses the **authorization code flow with PKCE**, the recommended flow for browser apps
([RFC 9700](https://datatracker.ietf.org/doc/html/rfc9700)). The whole flow lives in
`src/lib/oidc.ts`, so you can read it in a few minutes:

| File                               | What it does                                                                             |
| ---------------------------------- | ---------------------------------------------------------------------------------------- |
| `src/lib/oidc.ts`                  | Endpoints of `auth.barq.app`, the public client id, `startSignIn()` and `finishSignIn()` |
| `src/routes/+page.svelte`          | The "Sign In" button, which calls `startSignIn()`                                        |
| `src/routes/callback/+page.svelte` | The redirect URI: calls `finishSignIn()` and shows the claims from the ID token          |

It uses [`openid-client`](https://github.com/panva/openid-client) for the protocol details.

## How it works

```
  Browser (this app)                              auth.barq.app
        │                                               │
        │ 1. redirect to /oauth2/auth ─────────────────►│
        │    with code_challenge, state, nonce          │ user signs in and consents
        │◄─ 2. redirect to /callback?code=…&state=… ────┤
        │                                               │
        │ 3. POST /oauth2/token ───────────────────────►│
        │    with code + code_verifier                  │
        │◄─ 4. id_token + access_token ─────────────────┤
        │
        │ 5. show the claims from the id_token
```

1. `startSignIn()` makes a random PKCE code verifier, `state` and `nonce`, keeps them in
   `sessionStorage`, and redirects to the authorization endpoint with the verifier's
   SHA-256 hash as the `code_challenge`.
2. After the user signs in and consents, BARQ! redirects back with a one-time `code`. When the
   user declines, the redirect holds an `error` and `error_description` instead, and the
   callback page shows those.
3. `finishSignIn()` checks that `state` matches, then exchanges the code at the token endpoint,
   sending the code verifier. Only the app that started the sign-in knows the verifier, so a
   stolen code is useless to anyone else.
4. openid-client checks the ID token's issuer, audience, expiry and `nonce`.

This is a **public client**: it runs entirely in the browser, has no client secret and sends no
client authentication. The token request is a cross-origin `fetch` to `auth.barq.app`, which
allows it for the origins of the client's registered redirect URIs.

### Claims

Besides the standard `openid profile` claims (`name`, `preferred_username`, `picture`, …),
BARQ! adds its own claims under the `barq:` prefix, such as `barq:genders` and
`barq:spoken_languages`.

See <https://auth.barq.app/.well-known/openid-configuration> for all claims

## Running it locally

Requires Node.js 24 and pnpm (`corepack enable`).

```bash
pnpm install
pnpm run dev       # dev server
pnpm run check     # type check
pnpm run lint      # ESLint
pnpm run build     # static build into ./dist
```

`pnpm run dev` serves the app on <http://localhost:5173> and uses
`http://localhost:5173/callback` as the redirect URI, so after signing in you land back on your
dev server. A build (`pnpm run build`, `pnpm run preview`) uses the hosted demo's redirect URI.
Both are registered for the client id in this repo.

## Using BARQ! sign-in in your own app

You can easily register your own oauth applications at [The Developer Portal](https://web-a.barq.app/developers).

If you have any questions feel free to join our BARQ! [Developer Hub Chat on Telegram](https://t.me/+8uyNbfVqhvg5OWFk).
