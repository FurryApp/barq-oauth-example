<script lang="ts">
  import BarqLogo from "./BarqLogo.svelte";

  import euFlag from "$lib/assets/eu-flag.svg";
</script>

<footer class="m-auto max-w-6xl px-4">
  <div class="flex justify-center py-4"><BarqLogo className="w-8" /></div>

  <p class="text-center text-orange-100/45">
    &copy; BARQ! {new Date().getFullYear()} • All rights reserved
  </p>
  <p class="text-center text-orange-100/45">
    A Dutch furry non-profit organization, proudly based in the EU
  </p>
  <div class="mt-2 flex justify-center">
    <img src={euFlag} alt="EU flag" class="h-auto w-8" />
  </div>
</footer>
