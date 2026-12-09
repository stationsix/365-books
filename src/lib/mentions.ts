/** Anchor id for an honorable mention card, so theme lists can link straight to it. */
export const mentionId = (title: string) =>
  'hm-' +
  title
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
