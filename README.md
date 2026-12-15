# JDU Tech Labs

Portfolio and interactive demo sites for **JDU Tech Labs** — AI jailbreak research, Telegram & WhatsApp bots, web builds, and cybersecurity & reverse engineering. Built with HTML, CSS, and vanilla JavaScript. No build step or backend is required.

Live URL: **https://jdutechlabs.vercel.app/**

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Pages

| Page | Experience |
| --- | --- |
| `index.html` | JDU Tech Labs portfolio — hero, services, selected work, pricing, and contact |
| `demo-bakery.html` | Butter & Crumb artisan bakery |
| `demo-restaurant.html` | The Flame Grill restaurant |
| `demo-realestate.html` | Prestige Properties real estate |
| `demo-ecommerce.html` | VELVET streetwear store |
| `demo-fashion.html` | MAISON fashion boutique |
| `demo-barber.html` | Blade & Style barbershop |
| `demo-fitness.html` | IronHouse fitness studio |

The main portfolio features the Butter & Crumb, The Flame Grill, and Prestige Properties demos. The remaining demo pages are kept as extra concepts.

## Editing

- `styles.css`: JDU Tech Labs dark charcoal theme (background `#0b0d10`, silver/white text, purple accent `#6d4aff`), layout, and responsive rules.
- `site.js`: mobile navigation.
- `demo.css`: demo layouts and individual brand palettes.
- `demo-data.js`: demo content, images, products, services, prices, and business information.
- `demo.js`: shared demo rendering, product filtering, bags, quick view, property search, shortlists, forms, and mobile navigation.
- `theme-init.js`: applies the saved or system theme before styles load on demo pages.
- `theme-toggle.js`: shared demo light/dark toggle.
- `theme.css`: demo theme palettes.
- `favicon.svg`: JDU robot logo favicon.

Demo HTML files choose their experience with `data-demo` on the body. Their content is rendered by JavaScript. The main portfolio is fully authored in HTML.

## Contact channels

- Direct message: `@JDUtechlabsCEO` — https://t.me/JDUtechlabsCEO
- Bot: `@JDUtechlabs_bot` — https://t.me/JDUtechlabs_bot
- Channel: `@JDUtechlabs_HQ` — https://t.me/JDUtechlabs_HQ

## Interactions

- Store bags support quantities, item removal, size selection, and a calculated subtotal. Bags are saved separately per demo in browser storage under the `jdu-` prefix.
- Checkout and inquiry forms assemble a message, copy it to the clipboard, and open a Telegram DM with `@JDUtechlabsCEO`. They do not collect payment or create a server-side order.
- Booking and inquiry forms validate required fields and include the entered details in the prepared message.
- Property search filters the illustrative catalog by keyword, type, and price. Favorite properties are saved locally on the device.
- All demo inquiries go to JDU Tech Labs on Telegram. Demo brands and property listings are concepts, not live businesses or inventory.
- There is no authentication, comment section, Supabase integration, or geolocation dependency.

Fonts are delivered by Google Fonts and photographs by Unsplash. Native font fallbacks are provided. Reduced-motion preferences are respected.

## Deployment

Deploy the repository root as a static site on Vercel. No install command, build command, environment variables, or database configuration is necessary. Publish all HTML, CSS, JavaScript, SVG, and demo files together.

### Deploy from a phone

1. Open **https://github.com/K-Void-mdx/jdutechlabs** in your phone browser and confirm the `main` branch has the latest files.
2. Go to **https://vercel.com/new** in your phone browser and sign in with GitHub if prompted.
3. Under **Import Git Repository**, find **K-Void-mdx/jdutechlabs** and tap **Import**. (If it is not listed, tap **Adjust GitHub App Permissions** and grant Vercel access to the repo.)
4. On the Configure Project screen, set **Project Name** to `jdutechlabs`. Leave Framework Preset as **Other**, Root Directory as `./`, and Build and Output Settings empty.
5. Tap **Deploy** and wait for the build to finish.
6. Open **https://jdutechlabs.vercel.app/** to verify the live site.
7. Optional: in **Project Settings → Domains**, confirm `jdutechlabs.vercel.app` is listed. Every push to `main` redeploys automatically.
