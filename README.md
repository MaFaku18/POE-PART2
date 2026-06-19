# POE-full
HTML+CSS+JS
Project Overview
This website has been refactored and enhanced to present a cohesive, accessible, and production-ready static site. The updates improve usability, performance, maintainability, and content structure while preserving the original pages: home, product/pricing, gallery, community project, contact, about, and order/delivery.

Key Changes and Upgrades

Modernized structure: Converted page markup to semantic HTML5 elements (header, nav, main, footer) to improve screen-reader navigation and SEO.
Centralized styling: Extracted all styles to a single stylesheet styles.css for consistency and easier theme updates. CSS refactoring includes responsive grid/flex layouts, CSS variables for colors/spacing, and improved typography for readability.
Responsive design: Implemented mobile-first breakpoints and fluid images so layouts adapt across devices, improving accessibility and user experience on phones and tablets.
Accessibility improvements: Added descriptive alt text for images, keyboard-focus-visible styles, ARIA roles where appropriate, and improved color contrast to meet WCAG AA standards.
Performance optimizations: Optimized image assets and introduced best-practice loading attributes; reduced inline styles and consolidated resources for faster page loads.
Navigation & UX: Improved site navigation with a persistent header and clear calls-to-action, plus breadcrumb-like links on nested pages to reduce friction.
Interactive behavior: Centralized client-side scripts in script.js. Enhancements include form validation for the contact/order forms, lightbox functionality for the gallery, and subtle UI animations that respect user-reduced-motion preferences.
Content organization: Standardized page templates and improved file naming and structure for easier content edits: home.html, product and pricing.html, gallery.html, community project.html, contact.html, about.html, order and delivery information.html.
Asset management: Consolidated images under images and ensured consistent naming and compression to reduce bandwidth.
SEO & metadata: Added descriptive page titles, meta descriptions, and canonical links to improve discoverability and social sharing.
Documentation: Added this README and clear editing notes so future contributors can quickly update content, styles, or scripts.
How to Use and Maintain

Edit page content directly in the HTML files located in the site root.
Update styles in styles.css and scripts in script.js.
Replace or add optimized images in images.
Test forms locally by opening pages in a browser; progressive enhancement ensures functionality degrades gracefully if JavaScript is disabled.
