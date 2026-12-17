<script lang="ts">
  import { startSignIn } from "$lib/oidc";
</script>

<h1 class="text-3xl font-bold">Sign In With BARQ Demo</h1>
<p class="text-center">
  This demo app showcase how external apps can use BARQ as a single sign-on
  (SSO) provider. Simply click the "Sign In" button to authenticate.
</p>
<p class="text-center">
  If you want to integrate BARQ into your own app, reach out to us at <a
    href="mailto:support@barq.app"
  >
    support@barq.app
  </a>
</p>

<button
  class="cursor-pointer rounded-lg bg-amber-600 px-8 py-4 hover:bg-amber-700"
  onclick={startSignIn}
>
  Sign In With BARQ
</button>
