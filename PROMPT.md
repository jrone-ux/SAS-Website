Build the start of the new SAS website: the homepage header and hero.

Read these first, in full: CLAUDE.md, DESIGN.md (especially §7.1 Navigation, §7.7 Hero and §7.8 Orbit ring), and the Home section of content/site-content.md. Then look at reference/SAS-founders-hero.png. That image is the target for today.

1. Set up the project
- Create an Astro project in this folder: static output, TypeScript, no UI framework, no Tailwind.
- Move assets/sas-logo.png and assets/sas-founders.png into src/assets/ and render them with Astro's <Image> so they ship as AVIF/WebP with width and height set.
- Self-host Sora (500, 600) and Inter (400, 500, 600) with the @fontsource packages. Preload Sora 600 and Inter 400.
- Create src/styles/tokens.css from DESIGN.md §15.1 and use only those variables.
- Create a BaseLayout with <html lang="en">, a "Skip to content" link, a per-page title and meta description, Open Graph tags and a canonical URL (site: https://strategic-assistant.com).

2. Build the header (DESIGN.md §7.1) as src/components/Header.astro
- No box: no background, border or blur behind the nav.
- Logo and the "Strategic Assistant Staffing" wordmark on the left; Roles ▾, How It Works, Why SAS ▾, Clients, About ▾ in the middle; the small gold "Book a call" button on the right.
- Keyboard-accessible dropdowns, and the mobile menu below 1024px, exactly as DESIGN.md describes. Link to the URLs in CLAUDE.md, even though those pages don't exist yet.

3. Build the hero (DESIGN.md §7.7) as src/components/HeroFounders.astro, in this order:
- the founders photo, fading into black at the bottom;
- the SAS logo overlapping the fade, with the small orbit ring around it (§7.8);
- the H1 "Strategic Assistant Staffing", set in uppercase with CSS;
- the tagline "Scale your business without scaling your stress.", with "scaling your stress." in the gold shimmer (§7.9);
- the lead line;
- the "Book a call" and "See how it works →" buttons, with the floor glow under them.
Put the light beam, particles and radial glow from §8 behind the hero. Use the exact sizes, colours, masks and motion values in DESIGN.md. The founders photo must load eagerly with fetchpriority="high" and must never fade in.

4. Homepage SEO
On src/pages/index.astro, use the SEO title and meta description from the Home section of content/site-content.md. Add Organization structured data with: name, URL, logo, email info@strategic-assistant.com, phone 248.654.8439, and the Facebook, Instagram, LinkedIn and YouTube profiles from the footer content.

5. Check your work before you tell me it's done
- Run `npm run build` and fix every error and warning.
- Start the dev server and take screenshots at 1440, 768 and 375 px wide (install Playwright for this if you need to). Compare the 1440 screenshot with reference/SAS-founders-hero.png and fix visible differences: spacing, sizes, the fade, the logo position, the glow.
- Tab through the nav with the keyboard, open and close each dropdown and the mobile menu without a mouse, and confirm focus rings are visible.
- Check the page with prefers-reduced-motion turned on: no animation, nothing hidden.
- Then show me the three screenshots, tell me anything you couldn't match, and list the files you created.

Don't build any other homepage sections yet. We'll add them one at a time next.
