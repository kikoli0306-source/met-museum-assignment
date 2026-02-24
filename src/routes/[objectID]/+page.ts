import type { PageLoad } from './$types';

export const load: PageLoad = async ({ fetch, params }) => {
  const res = await fetch(
    `https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.objectID}`
  );

  if (!res.ok) {
    throw new Error('Response failed!');
  }

  return await res.json();
};