# Amanat Women's Wellbeing & Learning Platform

> *A clearer next step. Room to become.*

Amanat is a learning and wellbeing platform rooted in Kashmir. It supports young people navigating education and careers, and women exploring wellbeing, relationships, boundaries, personal growth, and parenting.

The project is implemented as a static website (no backend, build system, or application framework). The current homepage presents Amanat's programmes, speaker series, past gatherings, people, and contact options in a warm, editorial visual style.

## Features

- **Responsive homepage** — single-page layout designed for mobile, tablet, and desktop.
- **Navigation** — sticky top navigation with in-page section links and active-section indication while scrolling.
- **Mobile navigation menu** — accessible toggle menu with keyboard support (including Escape to close) and close-on-navigation behavior.
- **Career guidance and women's wellbeing programmes** — dedicated programme sections describing Amanat's learning and wellbeing offerings.
- **Three-day speaker programme** — featured programme section with speaker/session details.
- **Previous gatherings and workshops** — archive section highlighting past sessions.
- **Team and facilitator profiles** — people section for Amanat's team and facilitators.
- **Contact information and contact form** — direct phone/email contact details plus an accessible contact form (name, email, reason for contacting, message).
- **Scroll-reveal animations** — subtle reveal effects for content sections.
- **Accessibility and motion support** — skip-to-content link, visible keyboard focus states, semantic structure/labels, form status messaging, and `prefers-reduced-motion` support.

## Technology Stack

- **HTML5** — page structure and content (`AmanatHome.html`)
- **CSS3** — custom styles, layout refinements, focus states, and motion/reduced-motion rules (`styles.css`)
- **Vanilla JavaScript** — mobile menu behavior, scroll reveal, active navigation, and contact form validation/submission (`script.js`)
- **Tailwind CSS (CDN)** — utility classes loaded via the Tailwind CDN
- **Google Fonts** — Playfair Display, Poppins, and Spline Sans Mono
- **Material Symbols** — icon font for UI icons
- **Web3Forms** — client-side contact form submission endpoint

This project does **not** use a frontend framework, backend service, package build system, or automated test suite.

## Project Structure

```text
Desktop/amanat/
└── screens/
    └── amanat-home/
        ├── AmanatHome.html      # Main homepage
        ├── styles.css           # Custom site styles
        ├── script.js            # Site interactions and contact form logic
        └── assets/              # Local image assets used by the homepage
            ├── gathering-shazia.jpg
            ├── logo.jpg
            ├── series-day-1.jpg
            ├── series-day-2.jpg
            └── series-day-3.jpg
```

## Running Locally

Because this is a static site, you can run it without installing project dependencies.

### Option 1: Open the HTML file directly

Open `screens/amanat-home/AmanatHome.html` in a browser.

### Option 2: Serve with a simple local static HTTP server (recommended)

From the `Desktop/amanat` project root:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000/screens/amanat-home/AmanatHome.html
```

Serving locally is a good way to verify relative asset paths and script loading behavior.

## Contact Form Configuration

The contact form submits to Web3Forms:

- **Endpoint:** `https://api.web3forms.com/submit`
- **Required environment variable:** `WEB3FORMS_ACCESS_KEY`
- **Current HTML placeholder:** `__WEB3FORMS_ACCESS_KEY__` (in `screens/amanat-home/AmanatHome.html`, `data-web3forms-key`)

### Important notes

- The deployment process must inject the configured Web3Forms access key before publishing (replace the `__WEB3FORMS_ACCESS_KEY__` placeholder).
- **Never commit a real access key** to the repository.
- Because Web3Forms is a client-side integration, the key becomes **browser-visible after deployment**.
- Until the key is configured, the form is not production-ready; the page keeps a direct email fallback so users can contact Amanat at `amanat.kashmir.official@gmail.com`.

The form should only be considered production-ready after the key is configured and a real submission has been tested successfully.

### Example deploy-time injection (generic)

If your hosting platform supports a build/deploy command, you can replace the placeholder during deployment (example):

```bash
sed -i "s/__WEB3FORMS_ACCESS_KEY__/${WEB3FORMS_ACCESS_KEY}/g" screens/amanat-home/AmanatHome.html
```

Use the equivalent secret-injection mechanism provided by your hosting platform. Do not store the real key in source files.

## Deployment

Amanat is a static website. Deploy the site files as static assets and preserve relative paths.

Deploy together:

- `screens/amanat-home/AmanatHome.html`
- `screens/amanat-home/styles.css`
- `screens/amanat-home/script.js`
- `screens/amanat-home/assets/` (all referenced images)

General guidance:

- Set `WEB3FORMS_ACCESS_KEY` as a deployment secret/environment variable.
- Inject the key into the HTML placeholder during deployment.
- Publish the `screens/amanat-home/` contents so the HTML file and its relative `styles.css`, `script.js`, and `assets/` references remain intact.
- No hosting provider or deployment URL is preconfigured in this repository.

## Accessibility, Performance, and SEO

### Accessibility

- Skip-to-content link for keyboard users.
- Visible focus styles for interactive controls.
- Semantic page structure and labeled form controls.
- Accessible mobile menu state (`aria-expanded` / controlled menu).
- Form validation and status messages exposed with accessible messaging attributes.
- Reduced-motion support via `prefers-reduced-motion`.

### Performance

- Images extracted from embedded base64 data into local asset files.
- Lazy loading and async decoding applied to below-the-fold images.
- Hero/header logo kept eager for early rendering.
- Stale export references removed from the HTML.
- Core assets kept lightweight and local (HTML/CSS/JS + images).

### SEO

- Descriptive page title and meta description.
- Open Graph and Twitter metadata for sharing previews.
- Favicon/apple-touch icon using the existing Amanat logo.
- No canonical or social profile URLs are invented.

## Content and Maintenance

Before publication, verify:

- Programme dates and schedules
- Speaker names, roles, bios, and professional credentials
- Contact details (phone/email)
- Any copy changes affecting services or positioning

Content should remain accurate and responsible. Do not add invented clinical or psychiatric services, diagnoses, treatment claims, testimonials, statistics, or unverified qualifications.

## Current Limitations

- No automated test suite or build pipeline is configured.
- Browser-level responsive and accessibility testing remains pending.
- Web3Forms requires access-key configuration and live submission verification.
- Tailwind CSS is currently loaded through the CDN.
- Real contact-form delivery cannot be confirmed until a configured deployment is tested with a real submission.
