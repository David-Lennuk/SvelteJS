<script>
  export let errors = null;

  $: list = Array.isArray(errors)
    ? errors
    : errors && typeof errors === 'object'
      ? Object.values(errors).flat()
      : [];
</script>

{#if list && list.length}
  <ul>
    {#each list as msg}
      <li>{msg}</li>
    {/each}
  </ul>
{/if}