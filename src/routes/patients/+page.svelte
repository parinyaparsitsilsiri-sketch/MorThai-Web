<script lang="ts">
  import QRCode from '#lib/components/QRCode.svelte';
</script>

<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
  <nav class="bg-green-800 text-white shadow-lg mb-6">
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <a href="/" class="text-xl font-bold">🌿 MorThai Web</a>
      <span class="text-sm">ผู้ป่วย</span>
    </div>
  </nav>

  <main class="max-w-7xl mx-auto px-4">
    <h1 class="text-2xl font-bold mb-6">👤 ผู้ป่วย</h1>
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <p class="text-gray-500">กำลังพัฒนา... (Web version)</p>
      <div class="mt-4">
        <QRCode data="HN:sample-001" size={64} />
      </div>
    </div>
  </main>
</div>