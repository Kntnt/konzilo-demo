// The image keeps what Compose keeps in volumes in its own layers, on the engine's overlay file system, which
// refuses to rename a folder that a lower layer holds, with EXDEV, where a volume renames it; a folder a start
// makes, in the container's own layer, renames as on a volume. So each folder a program renames whole is made
// again in the container's layer at each start, before any program runs.

import { cpSync, existsSync, renameSync, rmSync } from 'node:fs';

// The folders a program renames whole that the image holds: Astro's cache in the builder's copy of the site,
// which the builder moves aside for each share link's build and back (the core's src/build/build.js).
export const RENAMED = ['/builder-work/site/node_modules/.astro'];

// `folder` copied, with its times, into the container's own layer and put in its own place.
export function intoOwnLayer(folder) {
  if (!existsSync(folder)) return;
  const copy = `${folder}.konzilo-demo-copy`;
  rmSync(copy, { recursive: true, force: true });
  cpSync(folder, copy, { recursive: true, preserveTimestamps: true, verbatimSymlinks: true });
  rmSync(folder, { recursive: true, force: true });
  renameSync(copy, folder);
}
