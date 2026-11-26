<script lang="ts">
  import { onMount } from 'svelte';
  import QRCode from 'qrcode';

  let { data = '', size = 128 } = $props();

  let canvas: HTMLCanvasElement;
  let error = $state('');

  onMount(async () => {
    if (canvas && data) {
      try {
        await QRCode.toCanvas(canvas, data, {
          width: size,
          margin: 2,
          color: { dark: '#005B41', light: '#FFFFFF' },
        });
      } catch (e) {
        error = (e as Error).message;
      }
    }
  });

  $effect(() => {
    if (canvas && data) {
      QRCode.toCanvas(canvas, data, {
        width: size,
        margin: 2,
        color: { dark: '#005B41', light: '#FFFFFF' },
      }).catch(e => { error = e.message; });
    }
  });
</script>

{#if error}
  <p class="text-red-500 text-xs">{error}</p>
{:else}
  <canvas bind:this={canvas} class="border rounded"></canvas>
{/if}