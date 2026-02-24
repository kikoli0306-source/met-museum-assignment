<script lang="ts">
  type MetObject = {
    title: string;
    medium: string;
    dimensions: string;
    artistDisplayName: string;
    artistDisplayBio: string;
    department: string;
    repository: string;
    isPublicDomain: boolean;
    primaryImage: string;
    objectURL: string;
  };

  const { data } = $props<{ data: MetObject }>();
</script>

<div class="card">
  <h1 class="h1">{data.title}</h1>

  <div class="meta">
    <div class="row"><span class="label">Medium:</span> <span>{data.medium}</span></div>
    <div class="row"><span class="label">Dimensions:</span> <span>{data.dimensions}</span></div>
    <div class="row"><span class="label">Artist Name:</span> <span>{data.artistDisplayName}</span></div>
    <div class="row"><span class="label">Artist Bio:</span> <span>{data.artistDisplayBio}</span></div>
    <div class="row"><span class="label">Department:</span> <span>{data.department}</span></div>
    <div class="row"><span class="label">Repository:</span> <span>{data.repository}</span></div>
  </div>

  {#if data.isPublicDomain}
    <div class="badge">Public Domain</div>
  {/if}

  {#if data.primaryImage}
    <img class="img" src={data.primaryImage} alt={data.title} />
  {:else}
    <p class="muted">No primary image available.</p>
  {/if}

  <p class="linkRow">
    <a class="link" href={data.objectURL} target="_blank" rel="noreferrer">
      View on The Met website
    </a>
  </p>
</div>

<style>
  .card {
    max-width: 980px;
    margin: 0 auto;
    padding: 8px 0;
  }

  .h1 {
    font-size: 42px;
    font-weight: 800;
    margin: 0 0 16px 0;
  }

  .meta {
    line-height: 1.6;
  }

  .row {
    margin: 6px 0;
  }

  .label {
    font-weight: 800;
  }

  .badge {
    display: inline-block;
    margin-top: 10px;
    padding: 6px 12px;
    border-radius: 999px;
    border: 1px solid #d1d5db;
    font-weight: 800;
    font-size: 14px;
  }

  .img {
    display: block;
    margin: 22px auto 0;
    max-height: 560px;
    max-width: 100%;
  }

  .muted {
    margin-top: 18px;
    opacity: 0.7;
    font-style: italic;
  }

  .linkRow {
    margin-top: 14px;
  }

  .link {
    color: #1d4ed8;
    text-decoration: underline;
    font-weight: 700;
  }
</style>