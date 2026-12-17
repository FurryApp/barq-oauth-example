<script lang="ts">
  import "./layout.css";

  import { resolve } from "$app/paths";
  import favicon from "$lib/assets/favicon.ico";
  import BarqLogo from "$lib/components/BarqLogo.svelte";
  import PageFooter from "$lib/components/PageFooter.svelte";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-dvh flex-col items-center justify-center px-4 py-8">
  <div class="flex max-w-lg flex-col items-center gap-8">
    <a href={resolve("/")} aria-label="BARQ! home" class="block">
      <BarqLogo className="w-16" />
    </a>
    {@render children()}
    <PageFooter />
  </div>
</div>
