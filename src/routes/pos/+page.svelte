<script lang="ts">
  let products = [
    { id: 1, name: 'ฟ้าทะลายโจร', price: 50 },
    { id: 2, name: 'ยาแก้ไอ', price: 30 },
    { id: 3, name: 'ยาแก้ปวด', price: 40 },
    { id: 4, name: 'ยาทา', price: 60 },
    { id: 5, name: 'ค่าบริการนวด', price: 200 },
    { id: 6, name: 'ค่าตรวจ', price: 150 },
    { id: 7, name: 'ยาสมุนไพร', price: 80 },
    { id: 8, name: 'ค่าแพทย์', price: 300 },
  ];

  let cart: { id: number; name: string; price: number; qty: number }[] = $state([]);
  let discount = $state(0);

  let subtotal = $derived(cart.reduce((sum, item) => sum + item.price * item.qty, 0));
  let total = $derived(subtotal - discount);

  function addToCart(product: { id: number; name: string; price: number }) {
    const existing = cart.find(c => c.id === product.id);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ ...product, qty: 1 });
    }
  }

  function changeQty(id: number, delta: number) {
    const item = cart.find(c => c.id === id);
    if (item) {
      item.qty += delta;
      if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
    }
  }

  function clearCart() {
    cart = [];
    discount = 0;
  }

  function checkout() {
    if (cart.length === 0) { alert('ตะกร้าว่าง'); return; }
    alert(`ชำระเงิน ${total.toFixed(2)} ฿\nขอบคุณครับ`);
    clearCart();
  }
</script>

<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
  <nav class="bg-green-800 text-white shadow-lg mb-6">
    <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <a href="/" class="text-xl font-bold">🌿 MorThai Web</a>
      <span class="text-sm">POS</span>
    </div>
  </nav>

  <main class="max-w-7xl mx-auto px-4">
    <h1 class="text-2xl font-bold mb-6">💳 POS (Point of Sale)</h1>
    <div class="pos-container">
      <div class="pos-products">
        <h3 class="font-semibold mb-4">รายการสินค้า/บริการ</h3>
        <div class="pos-grid">
          {#each products as p}
            <div class="pos-item" onclick={() => addToCart(p)}>
              <div class="name">{p.name}</div>
              <div class="price">{p.price} ฿</div>
            </div>
          {/each}
        </div>
      </div>

      <div class="pos-cart">
        <h3 class="font-semibold mb-4">ตะกร้า</h3>
        {#each cart as item}
          <div class="cart-item">
            <span>{item.name}</span>
            <div class="qty">
              <button onclick={() => changeQty(item.id, -1)}>-</button>
              <span>{item.qty}</span>
              <button onclick={() => changeQty(item.id, 1)}>+</button>
              <span>{(item.price * item.qty).toFixed(2)}</span>
            </div>
          </div>
        {/each}

        <div class="pos-total">
          <p>รวม: {subtotal.toFixed(2)}</p>
          <p>ส่วนลด: <input type="number" bind:value={discount} style="width:80px" /></p>
          <p class="grand-total">รวมสุทธิ: {total.toFixed(2)}</p>
        </div>

        <div class="pos-payment">
          <label>วิธีชำระ</label>
          <select>
            <option value="cash">เงินสด</option>
            <option value="transfer">โอน</option>
            <option value="card">บัตร</option>
          </select>
        </div>

        <button onclick={checkout} class="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800 mb-2">💰 ชำระเงิน</button>
        <button onclick={clearCart} class="w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600">🗑️ ล้างตะกร้า</button>
      </div>
    </div>
  </main>
</div>

<style>
  .pos-container { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
  .pos-products { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
  .pos-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(120px, 1fr)); gap: 0.75rem; margin-top: 1rem; }
  .pos-item { background: #f8f8f8; padding: 1rem; border-radius: 8px; text-align: center; cursor: pointer; transition: background 0.2s, transform 0.1s; border: 2px solid transparent; }
  .pos-item:hover { background: #e8f5e9; border-color: #005B41; transform: scale(1.02); }
  .pos-item .name { font-weight: 600; font-size: 0.9rem; }
  .pos-item .price { color: #005B41; font-weight: bold; }
  .pos-cart { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); position: sticky; top: 1rem; }
  .cart-item { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #eee; font-size: 0.9rem; }
  .cart-item .qty { display: flex; align-items: center; gap: 0.5rem; }
  .cart-item button { padding: 0.2rem 0.5rem; font-size: 0.8rem; }
  .pos-total { margin: 1rem 0; padding: 1rem 0; border-top: 2px solid #eee; }
  .pos-total p { margin-bottom: 0.5rem; }
  .grand-total { font-size: 1.2rem; font-weight: bold; color: #005B41; }
  .pos-payment { margin-bottom: 1rem; }
  .pos-payment select { width: 100%; padding: 0.5rem; }
  @media (max-width: 768px) { .pos-container { grid-template-columns: 1fr; } }
</style>