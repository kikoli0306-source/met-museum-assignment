<script lang="ts">
  let searchTerm = $state('');
  let objectIDs = $state<number[]>([]);
  let errorMsg = $state('');

  async function search() {
    errorMsg = '';
    objectIDs = [];

    if (!searchTerm.trim()) return;

    const url = `https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent(searchTerm)}`;
    const res = await fetch(url);

    if (!res.ok) {
      errorMsg = 'Search request failed.';
      return;
    }

    const data = await res.json();
    objectIDs = data.objectIDs?.slice(0, 10) ?? [];
  }

  async function getObjectData(id: number) {
    const url = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Object fetch failed!');
    return await res.json();
  }
</script>

<!-- ✅ Hero Image -->
<img
  class="hero"
  src="https://images.metmuseum.org/CRDImages/ma/original/DT1567.jpg"
  alt="The Metropolitan Museum of Art"
/>

<h1 class="h1">Welcome to the Met Inventory Info Website</h1>

<p class="p">
  This website displays information on two artworks at the Metropolitan Museum of Art:
</p>

<ol class="ol">
  <li>Wheat Field with Cypresses by Vincent van Gogh</li>
  <li>Washington Crossing the Delaware by Emanuel Leutze</li>
</ol>

<p class="p">
  You can learn about the artist, medium, dimensions, and location of the artworks,
  and check out more information about them on the official Met website.
  Enjoy the exploration!
</p>

<!-- 🔍 Search -->
<div class="searchRow">
  <input
    class="input"
    type="text"
    placeholder="Search for artworks by keyword (limit 10) ..."
    bind:value={searchTerm}
  />
  <button class="btn" onclick={search}>Search</button>
</div>

{#if errorMsg}
  <p class="error">{errorMsg}</p>
{/if}

<div class="results">
  {#if objectIDs.length === 0 && searchTerm.trim()}
    <p class="muted">No results found. Try searching for "sunflower" or "monet".</p>
  {/if}

  {#each objectIDs as id}
    {#await getObjectData(id)}
      <p class="muted">Loading {id}...</p>
    {:then objectData}
      <a class="resultLink" href={`/${id}`}>
        {objectData.title}
      </a>
    {:catch}
      <p class="error">Failed to load {id}</p>
    {/await}
  {/each}
</div>

<style>
  .hero {
    width: 100%;
    max-height: 380px;
    object-fit: cover;
    display: block;
    margin-bottom: 28px;
    border-radius: 10px;
  }

  .h1 {
    font-size: 36px;
    font-weight: 800;
    margin: 0 0 14px 0;
  }

  .p {
    margin: 10px 0;
    line-height: 1.6;
  }

  .ol {
    margin: 10px 0 10px 22px;
    line-height: 1.6;
  }

  .searchRow {
    display: flex;
    gap: 12px;
    margin-top: 18px;
    max-width: 720px;
  }

  .input {
    flex: 1;
    padding: 10px 12px;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 16px;
  }

  .btn {
    padding: 10px 16px;
    border: none;
    border-radius: 8px;
    background: #2563eb;
    color: white;
    font-weight: 700;
    cursor: pointer;
  }

  .btn:hover {
    filter: brightness(0.95);
  }

  .results {
    margin-top: 18px;
  }

  .resultLink {
    display: block;
    margin: 6px 0;
    color: #1d4ed8;
    text-decoration: underline;
    font-weight: 600;
  }

  .muted {
    opacity: 0.7;
  }

  .error {
    color: #dc2626;
    font-weight: 600;
  }
</style>