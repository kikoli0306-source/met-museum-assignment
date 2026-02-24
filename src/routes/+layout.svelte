<script lang="ts">
  const { children } = $props();
</script>

<nav class="navbar">
  <div class="wrap">
    <div class="title">The Met Inventory Pages</div>

    <div class="links">
      <a href="/">Home</a>
      <a href="/wheat-field">Wheat Field with Cypresses</a>
      <a href="/washington">Washington Crossing the Delaware</a>
    </div>
  </div>
</nav>

<main class="page">
  <div class="wrap">
    {@render children()}
  </div>
</main>

<style>
  /* ✅ 关键：去掉默认 margin 8px */
  :global(body) {
    margin: 0;
    font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji",
      "Segoe UI Emoji";
    color: #111827;
  }

  .navbar {
    background: #b91c1c;
    color: white;
    padding: 18px 24px;
  }

  .wrap {
    max-width: 980px;
    margin: 0 auto;
  }

  .title {
    font-size: 42px;
    font-weight: 700;
    margin: 0 0 10px 0;
  }

  .links {
    display: flex;
    gap: 18px;
    flex-wrap: wrap;
  }

  .links a {
    color: white;
    text-decoration: none;
    font-weight: 600;
  }

  .links a:hover {
    text-decoration: underline;
  }

  .page {
    padding: 28px 24px;
  }
</style>