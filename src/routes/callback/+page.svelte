<script lang="ts">
  import { AuthorizationResponseError, ResponseBodyError } from "openid-client";
  import { onMount } from "svelte";

  import { replaceState } from "$app/navigation";
  import { resolve } from "$app/paths";
  import { finishSignIn, type IdToken } from "$lib/oidc";

  let loading = $state(true);
  let error: string | null = $state(null);
  let error_description: string | null = $state(null);
  let token: IdToken | undefined = $state(undefined);

  // The page is prerendered, so read the URL only in the browser.
  onMount(async () => {
    const currentUrl = new URL(globalThis.location.href);

    try {
      token = await finishSignIn(currentUrl);
    } catch (error_) {
      // The user declined, or auth.barq.app refused the code exchange
      if (
        error_ instanceof AuthorizationResponseError ||
        error_ instanceof ResponseBodyError
      ) {
        error = error_.error;
        error_description = error_.error_description ?? null;
      } else {
        error = error_ instanceof Error ? error_.message : String(error_);
      }
    } finally {
      loading = false;
      // The code is used up: drop it from the address bar, so a reload doesn't try it again.
      // Only after an await: SvelteKit's router isn't ready while the first page mounts.
      replaceState(resolve("/callback"), {});
    }
  });
</script>

{#if loading}
  <p>Signing you in…</p>
{/if}
{#if token}
  <div class="flex flex-col items-center">
    <h1 class="text-3xl font-bold">
      Hi <span class="text-orange-600">{token.name}</span>!
    </h1>
    {#if token.preferred_username}
      <h3 class="my-4 text-xl font-bold">@{token.preferred_username}</h3>
    {/if}

    {#if token.picture}
      <img
        src={token.picture + "?width=256"}
        alt="Profile"
        class="h-24 w-24 rounded-xl"
      />
    {/if}

    {#if token["barq:genders"]}
      <div class="mt-4">
        {token["barq:genders"].join(", ")}
      </div>
    {/if}
    {#if token["barq:spoken_languages"]}
      <div class="mt-4">
        🌐 {token["barq:spoken_languages"].join(", ")}
      </div>
    {/if}
  </div>
{/if}
{#if error}
  <h1 class="text-3xl font-bold">Whoops!</h1>

  <p class="text-red-500">{error}</p>
  {#if error_description}
    <p class="text-red-500">{error_description}</p>
  {/if}
{/if}

<a
  class="cursor-pointer rounded-lg bg-amber-600 px-8 py-4 hover:bg-amber-700"
  href={resolve("/")}
>
  Go back
</a>
