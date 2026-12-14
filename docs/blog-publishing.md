# Publishing the Centex journal

Posts live in `src/lib/blog.ts`. Add an original article with a unique descriptive slug, title, description, category, actual publication and update dates, source date, primary-source title and URL, related coverage slug, and sections. Every post MUST include a relevant high-quality image and descriptive imageAlt. Save a licensed or generated image in public/images, optimize it for the web, and use it in the card, article cover and social metadata. Do not publish a text-only post or use unrelated imagery. Current editorial scenes are AI-generated and labeled as illustrative; do not present them as real Centex clients, staff or news events. New entries automatically appear on the homepage, searchable journal index, article routes, related stories, social metadata, and sitemap after a build and deployment.

Research current primary sources such as TDI, FEMA, NOAA, or NAIC. Read the underlying release, verify its date, and distinguish proposals from adopted rules and effective dates. Link every source in the article; extend the source model if an article needs multiple sources. Do not reproduce articles, invent savings, promise coverage, invent expert review, or change publication dates to simulate freshness. Prefer a useful, original explanation over a target word count. Avoid duplicate topics and keyword stuffing.

Weekly cadence: Mondays at 9:00 a.m. Asia/Manila, via a Codex thread automation. The automation researches, writes one post, runs checks, commits only its changes, pushes to origin/main, and verifies the Vercel deployment. This is a Codex automation, not a Vercel cron; execution depends on the automation being able to access the local project and authenticated tools. If no substantive new news is available, publish a clearly labeled evergreen guide based on current official sources. Report blockers rather than publishing unverified material.

Before publishing: run `npm test` and `npm run build`; verify the new route, canonical, social image, structured data, sitemap, links, and mobile layout. Do not overwrite unrelated work or force-push. Keep mail credentials and quote delivery configuration untouched.

SEO uses the current production host. When the new site moves to the Centex custom domain, set `SITE_URL` to its final HTTPS origin in Vercel and redeploy. Coordinate redirects from the former host. Verify domain ownership in Google Search Console and submit `/sitemap.xml`; this requires the site's owner and is not completed by adding metadata. Search ranking and indexing are not guaranteed.

## October 27, 2026 article image

`public/images/insurance-fraud-awareness.webp` was created with the built-in image generation tool and optimized to 1440 x 960 WebP. It is a symbolic still life, labeled as AI-generated illustration in the article, not a photograph of a real event.

Prompt: Create a high-quality editorial illustration with realistic photographic textures for an insurance agency journal article about preventing insurance fraud. Landscape 3:2 composition. On a light oak desk beside a softly sunlit window: a magnifying glass resting over blank insurance paperwork, a navy blue folder, a small ceramic white house and a blue toy car. Thoughtful clean arrangement, warm neutral tones with navy and sky blue accents, realistic scale, subtle depth of field. No people, no readable text, no logos, no seals, no police imagery, no watermark. This is a symbolic still life, not a depiction of an actual news event. Keep all key objects in the central safe crop area.

## December 7, 2026 article image

The built-in image generation tool created the illustration for `public/images/texas-insurance-complaint-paperwork.webp`. The article labels the image as AI-generated.

> Create a 3:2 horizontal editorial photograph-style illustration for a Texas insurance agency article about preparing an insurance complaint. Overhead scene on a muted blue-gray kitchen table: a dark-blue accordion file folder partly open, a plain closed envelope, and a cream notebook open beside a pen; one hand arranges a small stack of papers with subtle abstract gray lines and no legible text. Soft, natural side light, realistic materials, calm and orderly, restrained cream and slate palette. Keep the folder, papers and hand near the center for a wide mobile crop. No visible face, no actual claimant, no legible lettering, no addresses or policy numbers, no trademarks, no watermark.

## December 14, 2026 article image

The built-in image generation tool created the illustration for `public/images/texas-consumer-rights-notices.webp`. The article labels the image as AI-generated.

> Create a landscape 3:2 editorial photograph-style illustration for an article about Texas consumer rights notices for personal auto, home and renters insurance. On a sunlit entryway console, place two separate small piles of cream policy-style pages with faint abstract gray lines, a pair of house keys and an unbranded car key remote. In the soft background, show a residential front door with diffused glass. Natural daylight, calm blue-gray and warm wood tones, polished real textures, a three-quarter view with the objects in the middle for a mobile crop. No people, legible text, seals, trademarks, identifiable address, or watermark. This is a symbolic editorial illustration, not a government document or actual customer scene.
