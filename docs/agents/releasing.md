read when taking up a release of Konzilo or Konzilo Design, or building and publishing the image

What the scripts' own headers do not say. `image/build.mjs`, `image/checks/visitor.mjs`, `scripts/check.mjs` and `scripts/shoot.mjs` each say how they are run.

## Taking up a release

Both packages are pinned by a tarball in `vendor/`, each the asset of its release on GitHub: `kntnt-konzilo-<version>.tgz` and `kntnt-konzilo-design-<version>.tgz`.

The built site is the reference for the design: a release is judged by how the pages look beside how they looked before it.

1. Before anything else, `npm run build`, then `npm run shoot -- --all --out shots/before`: every page as it is.
2. Put the release's tarball in `vendor/`, name it in `package.json`, bring the lock up to it, and remove the old tarball. Then remove `node_modules` and run `npm ci`, so that the tree is what the lock says.
3. For Konzilo Design, run `konzilo-design resolve` on `design/site.design.json`.
4. `npm run check` and `npm run check:seed` pass with no refusal and no warning.
5. `npm run build`, then `npm run shoot -- --all --compare shots/before`, and look at each page beside its earlier self in `shots/compare/`, in the parts of about 2,000 px the script cuts a tall pair into. Compare what is drawn, not the pages' heights alone.
6. The image takes the core's source at the tag of the pinned tarball's version, from `~/Projects/konzilo` when that clone has the tag, else from GitHub, and stops unless every file of the tarball is the same at the tag (`image/lib/core.mjs`). So a core that is not released cannot go into an image.

The image follows the core's `compose/compose.yaml` by hand: a new container, volume, secret or setting there is a program in `image/runtime/programs.mjs`, a folder in `image/base.sh` and `image/runtime/prepare.mjs`, or a setting in `ENVIRONMENT`. Forgejo's settings are read from the core's file (`image/runtime/app-ini.mjs`). A program that renames a folder the image's layers hold fails with `EXDEV` on the engine's overlay file system, where a volume renames it; `image/runtime/layers.mjs` lists such folders, which each start makes again in the container's own layer.

Known upstream fault: since Konzilo Design 0.16.0 the build warns `[lightningcss minify] 'target-current' is not recognized as a valid pseudo-class`, from the following menu's `:target-current`. Lightning CSS 1.33.0 lags the CSS spec there: its own types know the pseudo-class and its parser does not, and it keeps the rule unchanged in the output. `npm run check` prints the warning and passes; it is neither worked around here nor reported.

## Publishing the image

The image is built from a commit, and its labels name that commit and the version given, so commit first. `X.Y.Z` is the image's version; the commit it names is tagged `vX.Y.Z` afterwards.

```
npm run image:test
npm run image:build -- --platform both --version X.Y.Z --tag kdemo-img-konzilo-demo:X.Y.Z
npm run image:check -- --no-build --tag kdemo-img-konzilo-demo:X.Y.Z
npm run image:check:arches -- --no-build --tag kdemo-img-konzilo-demo:X.Y.Z
gh auth token | docker login ghcr.io -u "$(gh api user --jq .login)" --password-stdin
npm run image:build -- --platform both --version X.Y.Z --tag ghcr.io/konzilo/konzilo-demo:X.Y.Z --tag ghcr.io/konzilo/konzilo-demo:latest --push
docker buildx imagetools inspect ghcr.io/konzilo/konzilo-demo:X.Y.Z
```

- The push builds again from the same builder's cache, so that what is pushed is what was proved, but for the step that writes the image's date. If `HEAD` has moved since the proof, give `--site <commit>` to both builds.
- Then prove what the registry holds: remove the local copies by name, run the README's command word for word, and run the two checks with `--no-build` against the pulled image. The README's command pulls `latest` alone, so pull the version's own tag by name before the checks.
- Leave Docker as it was: `docker logout ghcr.io`, and remove by name the pulled images, the local image, the builder (`docker buildx rm kdemo-img-builder`, which takes its cache with it) and `moby/buildkit:buildx-stable-1` when no other builder uses it. Never a prune.
- Publishing uses Thomas's `gh` token, which has `write:packages`. It is never printed.

## What was tried, and how

- **1.0.0**, 2026-11-13, at `4d203d5`: Docker Desktop on a Mac with Apple silicon, arm64 natively and amd64 emulated, in Chromium and Firefox.
- **1.2.0**, 2026-11-13, at `10c9064`, on Konzilo Design 0.12.0: the same, and on the logistics page that the quotation stands beside the card at 1440 px and under it at 390 px, by the boxes Playwright measures.
- **1.3.0**, 2026-11-28, at `a5d04d9`, on Konzilo 0.11.1 and Konzilo Design 0.16.1: the same in Chromium, and every host's `421` to a foreign name, a violation report taken at `/_konzilo/violations`, an unreadable consent record refused at `/_konzilo/consent`, an address not found in the web server's log, and the draft in the Reviewer's live preview and nowhere public; the README's command, the checks against the pulled image, and the manifest fetched from the registry with no sign-in.
- **1.4.0**, 2026-11-30, at `c9b234e`, on Konzilo 0.12.1 and Konzilo Design 0.16.1: the same as 1.3.0, and the admin host serving the body field's styles at `/body.css` and refusing `/_konzilo/titles` to one not signed in. The check found that Konzilo 0.12.0 wrote no `/body.css` in the image, since its builder read the site's Astro configuration from another folder than the site's, where `fromDesign('./design/site.design.json')` finds no file; Konzilo 0.12.1 reads it from the site's folder.
- **1.5.0**, 2026-11-30, at `e847212`, on Konzilo 0.13.0 and Konzilo Design 0.17.0: the same as 1.4.0. Beside 1.4.0's pages, 16 of 130 shots differed: the logos of Home's and Customers' lists and the hero's logo on `/go/site-assessment/` in one colour, the cards' symbols drawn by their shape in the same accent, and the cookie policy's consent ID and time, which differ at every visit; the rest were the same to the pixel.
- **1.6.0**, 2026-11-30, at `445f9e7`, on Konzilo 0.14.0 and Konzilo Design 0.17.0: the same as 1.5.0, and the Admin's *Users* page listing the three people, each marked as the start puts back, and adding a colleague, whose mail Forgejo wrote to its log with a link that leads to choosing a password; the Editor's share link to the draft, read in a browser with no session from the share's own build; Forgejo's root leading on to the editor; and `/_konzilo/users` and a share's address refusing one not signed in or with no cookie. The check found that a share link's build failed with `EXDEV`, since the builder renames Astro's cache, `node_modules/.astro`, which the image's layers held; each start now makes it again in the container's own layer. Beside 1.5.0's pages, 2 of 130 shots differed: the cookie policy's consent ID and time, at both widths; the rest were the same to the pixel.
- **1.7.0**, 2026-11-30, at `aae5aea`, on Konzilo 0.15.0 and Konzilo Design 0.18.0: the same as 1.6.0. The core's `compose/` is the same at 0.15.0 as at 0.14.0, so the image's arrangement stayed as it was. Beside 1.6.0's pages, 2 of 130 shots differed: the cookie policy's consent ID and time, at both widths; the rest were the same to the pixel. That is what the releases mean for this site: no post list of it asks for one post, and the industries' lists of case studies, which ask for the core's default and find one or two, keep their columns, and no hero or list of logos gives colours of its own.
- **1.8.0**, 2026-12-01, at `44362ce`, on Konzilo 0.17.0 and Konzilo Design 0.19.0: the same as 1.7.0, and each save live on the public site with its release's policy, the header its rules give it, which the web server now imports with the folder of the releases, and the content repository's LFS let through to Forgejo, which answers it with `401` as Git LFS, where the web server answers any other path on that host with an empty `404`. The image gives the web server `KONZILO_CONTENT_REPOSITORY`; Forgejo's `LFS_MAX_FILE_SIZE` came from the core's file by itself, and the seed keeps the source's LFS lines for `media/**` and `documents/**` as it makes the image's state. The build found that the core's intake runs Git to learn whether it reads a checkout, so the stage that makes the demo content now stands on the base with Git. Beside 1.7.0's pages, 8 of 130 shots differed: the three vacancies at both widths, whose "Other vacancies" now stands in Konzilo Design's `rows`, with each vacancy's date and none of its office, team, employment or last day to apply, which the site's own rows showed; and the cookie policy's consent ID and time, at both widths. The rest were the same to the pixel: no picture moved with the masters' new names. The README's command, signed out of the registry, fetched `latest` and was ready in 3.3 seconds, and both checks passed against the pulled `1.8.0`.
- **1.9.0**, 2026-12-01, at `7f5c090`, on Konzilo 0.18.0 and Konzilo Design 0.20.0: the same as 1.8.0. The core's `compose/` is the same at 0.18.0 as at 0.17.0, so the image's arrangement stayed as it was. `npm run check:seed` made the same 49 posts live with no refusal, so no related list of the site's is refused for sharing no term with its post. Beside 1.8.0's pages, 2 of 130 shots differed: the cookie policy's consent ID and time, at both widths; the rest were the same to the pixel. That is what the releases mean for this site: no author of it has an image, so no author's page or byline draws a portrait, and no setting of it is an `insert`. The README's command, signed out of the registry, fetched `latest` and was ready in 3.4 seconds, and both checks passed against the pulled `1.9.0`.
- **1.1.0**, 2026-11-13, at `c8bfe55`: the same, by a Sonnet agent from this file alone, and Customers' filter by solution against the image's own search service: a word that all four case studies match, alone and narrowed to each of three solutions.
- **With no sign-in**, once the package was public: the README's command with `DOCKER_CONFIG` set to an empty folder and `DOCKER_HOST` to Docker Desktop's socket, so that no stored sign-in could be used. It fetched the index the push had made and answered on all four addresses.
- **Podman and nerdctl** were tried inside Linux containers on that Mac, since neither is installed on it: rootless Podman in `quay.io/podman/stable`, privileged, with `vfs` storage, and nerdctl with containerd in `debian:bookworm-slim` with the native snapshotter, the image flattened to one layer for both, since their usual storage does not work on Docker Desktop's kernel. The Podman container leaves three anonymous volumes behind when it is removed; remove them by name.
- **Held to 2 GB of memory** (`image:check -- --limits`), the live preview has been killed while a save was built. The README asks for 4 GB.
- **Not tried:** Windows, Docker Engine on Linux, OrbStack, Colima, Rancher Desktop, WebKit.
