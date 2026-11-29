# NOVA CRAFT'S STUDIO'S

An independent web design studio portfolio and seven interactive concept websites. Built with HTML, CSS, and vanilla JavaScript. No build step or backend is required.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Pages

| Page | Experience |
| --- | --- |
| `index.html` | Studio portfolio, project filters, services, process, pricing, FAQ, and contact |
| `demo-bakery.html` | Butter & Crumb artisan bakery |
| `demo-restaurant.html` | The Flame Grill restaurant |
| `demo-ecommerce.html` | VELVET streetwear store |
| `demo-fashion.html` | MAISON fashion boutique |
| `demo-barber.html` | Blade & Style barbershop |
| `demo-fitness.html` | IronHouse fitness studio |
| `demo-realestate.html` | Prestige Properties real estate |

## Editing

- `styles.css`: portfolio styles and shared layout primitives.
- `site.js`: portfolio filtering and mobile navigation.
- `demo.css`: demo layouts and individual brand palettes.
- `demo-data.js`: demo content, images, products, services, prices, and business information.
- `demo.js`: shared demo rendering, product filtering, bags, quick view, property search, shortlists, forms, and mobile navigation.
- `theme-init.js`: applies the saved or system theme before styles load.
- `theme-toggle.js`: shared light/dark toggle, saved preference, and system-theme updates.
- `theme.css`: theme palettes, toggle styles, wordmark styles, and bakery highlight styles.

The demo HTML files choose their experience with `data-demo` on the body. Their content is rendered by JavaScript. The main portfolio is fully authored in HTML.

## Interactions

- Store bags support quantities, item removal, size selection, and a calculated subtotal. Bags are saved separately per demo in browser storage.
- Checkout opens a prefilled WhatsApp order request. It does not collect payment or create a server-side order.
- Booking and inquiry forms validate required fields and include the entered details in a WhatsApp message for review and sending.
- Update requests include the visitor's email in WhatsApp. There is no email subscription database or automated newsletter service.
- Property search filters the illustrative catalog by keyword, type, and price. Favorite properties are saved locally on the device.
- All demo inquiries go to NOVA CRAFT'S STUDIO'S at `2347046855205`. Demo brands and property listings are concepts, not live businesses or inventory.
- There is no authentication, comment section, Supabase integration, or geolocation dependency.
- The theme follows the device preference until a visitor chooses light or dark; the choice is saved locally and used across all pages.

Fonts are delivered by Google Fonts and photographs by Unsplash. Native font fallbacks are provided. Reduced-motion preferences are respected.

## Deployment

Deploy the repository root as a static site on Vercel, GitHub Pages, or another static host. No install command, build command, environment variables, or database configuration is necessary. Publish all HTML, CSS, JavaScript, and favicon files together.

## Verification

The refresh was checked in Chromium at widths of 320, 390, 768, and 1440 pixels, including document overflow, internal anchors, mobile navigation, product filtering, bag persistence and quantities, size selection, order messages, property search, saved properties, and inquiry form messages. JavaScript syntax and Git whitespace checks also passed.
