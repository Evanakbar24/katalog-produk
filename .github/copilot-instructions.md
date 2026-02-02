# Copilot Instructions for Katalog Produk

## Project Overview

**Pusat Gaming** is a responsive gaming equipment e-commerce website built with vanilla HTML, CSS, and JavaScript. It showcases gaming products (monitors, PCs, keyboards, mice) with category filtering and smooth animations.

## Architecture

### File Structure

- `index.html` - Single-page application with complete HTML structure
- `dist/css/style.css` - All styling (309 lines, mobile-first responsive design)
- `dist/js/script.js` - Vanilla JavaScript for interactivity (no frameworks)
- `assets/image/` - Product images organized by category in `produk/` folder

### Key Features

1. **Responsive Navigation**: Mobile hamburger menu that toggles via `.menu-active` class
2. **Product Filtering**: Tag-based filtering using `data-filter` attributes matching category names
3. **Scroll Animations**: AOS (Animate On Scroll) library for entrance animations
4. **Sections**: Hero, Services (Layanan), Products (Produk), Contact (Kontak)

## Developer Patterns & Conventions

### JavaScript Event Handling

- Use `document.querySelector()` for single elements, `querySelectorAll()` for collections
- Toggle CSS classes for state changes (e.g., `classList.toggle()`, `classList.add()`, `classList.remove()`)
- Avoid inline JavaScript; link `dist/js/script.js` at end of body

**Example** (from [dist/js/script.js](dist/js/script.js)):

```javascript
const btnProduk = document.querySelectorAll(".produk-box ul li");
button.classList.add("active"); // State management via classes
```

### CSS Styling Approach

- Mobile-first: Base styles are mobile, media queries at `768px` and `992px` breakpoints
- Color scheme: Primary accent is `#ff5733` (orange), neutral text `#333`
- Flexbox/Grid for layouts (no Bootstrap or CSS frameworks)
- Font: Poppins from Google Fonts

### HTML Data Attributes for Filtering

Product images use `data-filter="category"` to enable dynamic filtering:

```html
<img src="..." data-filter="monitor" />
```

JavaScript compares `img.getAttribute("data-filter")` with button text to toggle visibility.

## Common Workflows

### Adding a New Product Category

1. Add new `<li>` button in `#produk .produk-box ul`
2. Add product `<img>` elements with matching `data-filter="category-name"` (lowercase)
3. No JavaScript changes needed; existing event loop handles filtering

### Styling Changes

- Modify `dist/css/style.css` directly
- Test mobile responsiveness at `768px` breakpoint (hamburger menu threshold)
- Update color variables if changing the `#ff5733` accent color

### Mobile Menu Behavior

- Hamburger icon (`.ri-menu-line`) appears only at `max-width: 768px`
- Menu slides down with `top: -100%` to `top: 100px` transition
- Auto-closes on scroll via `window.onscroll` event

## External Dependencies

- **AOS**: Scroll animation library via CDN (`unpkg.com/aos`)
- **Remix Icon**: Icon library via CDN (version 4.8.0)
- **Google Fonts**: Poppins font family

## Notes for AI Agents

- This is a **static site** with no backend; all content is hardcoded in HTML
- Product filtering is **visibility-based** (display: none/block), not DOM manipulation
- No build process required; serve directly from root directory
- All state is managed through CSS classes; no state management library
