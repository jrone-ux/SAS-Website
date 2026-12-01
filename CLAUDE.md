# SAS website: project rules

This folder builds the new strategic-assistant.com for Strategic Assistant Staffing (SAS).

## Always
- Read `DESIGN.md` before writing or changing any UI, and follow it exactly. It is the source of truth for colour, type, spacing, glass, glow, motion and components.
- Take all copy from `content/site-content.md`. Never invent facts, numbers, clients, quotes or prices.
- Where the content says **[CONFIRM]**, use the copy as written without the marker, and add a `TODO(confirm): <what>` comment next to it in the code.
- Match `reference/SAS-founders-hero.png` for the homepage header and hero.

## Naming
- Say "Virtual Assistant", never "Virtual Professional".
- Say "Account Manager", never "Customer Success Manager".
- SAS does not offer "VA Zero". Never mention it.

## Calls to action
- Primary, everywhere: "Book a call", linking to `/contact`.
- Secondary: "Take the free assessment", linking to https://go.strategic-assistant.com/leadmagnet-page

## Stack
- Astro, static output, TypeScript, plain CSS (no Tailwind, no UI framework).
- Design tokens live in `src/styles/tokens.css` (from DESIGN.md §15.1). Use the variables; don't hardcode colours.
- Images go in `src/assets/` and render with Astro's `<Image>` component.

## URLs
| Page | URL |
| --- | --- |
| Home | / |
| Our Roles | /roles |
| Sales & Business Development | /roles/sales-business-development |
| Executive Assistant | /roles/executive-assistant |
| Marketing & Social Media | /roles/marketing-social-media |
| Customer Service | /roles/customer-service |
| Bookkeeping | /roles/bookkeeping |
| How It Works | /how-it-works |
| Why SAS | /why-sas |
| Why Filipino Virtual Assistants | /why-filipino-virtual-assistants |
| Clients | /clients |
| Our Story | /our-story |
| Careers | /careers |
| Blog | /blog |
| Contact | /contact |
| Terms & Conditions | /terms |
| Privacy Policy | /privacy |

## Before saying a task is done
- `npm run build` passes with no errors.
- Check the page at 1440, 768 and 375 px wide.
- Work through the checklist in DESIGN.md §18.
