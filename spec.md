# YS Momos Bar

## Current State
New project with empty Motoko backend and no frontend.

## Requested Changes (Diff)

### Add
- Full single-page website for a street food stall "YS Momos Bar"
- Hero section: neon title, tagline, background image (night street food stall), Order Now CTA
- About section: stall description
- Menu section: 5 menu item cards (Veg, Paneer, Chicken, Fried, Tandoori Momos) each with image, description, price
- Gallery section: 6+ food/stall photos in a grid
- Location section: embedded Google Map + descriptive text
- Contact section: phone number, WhatsApp order button, Instagram link
- Footer: brand name + tagline
- Dark street-food theme: black background, neon yellow (#FFD700) and red (#FF3B3B) highlights
- Mobile-first responsive layout
- Smooth scrolling navigation
- Food delivery style CTA buttons

### Modify
- Backend: keep minimal (no backend logic needed for static site)

### Remove
- Nothing

## Implementation Plan
1. Generate food images: hero background (night momos stall), 5 menu item images, 6 gallery images
2. Build single-page React app with all sections
3. Style with Tailwind using dark theme, neon yellow/red palette
4. Add smooth scroll nav, mobile hamburger menu
5. Embed Google Maps iframe for location
6. WhatsApp link and Instagram link in contact section
