# Product

## Register

product

## Users

Mobile-first shoppers browsing Coach on their phone, mid-consideration on a single
product. They arrive from social, search, or a collection page and want to judge the
piece quickly: see it worn, see the details, understand the price, and add to bag with
one thumb. Secondary users are the design and engineering team using this screen as a
clickable prototype and the seed for a fuller Next.js commerce app.

Context of use: handheld, one-handed, often on the move, frequently on cellular. Decisions
are emotional first (does this look good, do I want it) then practical (price, buy).

## Product Purpose

A mobile product detail page (PDP) for Coach that leads with product storytelling and
collapses the distance to purchase. It exists to make a single piece feel desirable and
buyable in seconds: hero gallery and video, real-world "out in the wild" social proof,
and a persistent, reachable purchase bar (Add to Bag + Apple Pay).

Success looks like: the shopper understands the product and reaches a confident
add-to-bag decision without scrolling friction, pinch-zooming, or hunting for the price
or the buy button. This prototype is the reference implementation that grows into the
production app.

## Brand Personality

Coach is modern-heritage American luxury: confident, crafted, and expressive without
being loud. Voice is warm, assured, and editorial. Three words: assured, crafted,
expressive. The interface should feel like a well-made leather good, quiet hardware,
considered proportions, nothing shouting for attention except the product itself.

Emotional goals: desire, trust, ease.

## Anti-references

- Generic templated Shopify PDPs (stacked specs, sticky discount banners, review-star clutter).
- Marketplace density (Amazon/eBay): competing CTAs, badges, cross-sell noise.
- Loud sale-driven fast-fashion retail: neon urgency, countdown timers, shouting type.
- Over-chromed app UI: heavy gradients, glassmorphism, drop-shadow soup, decorative motion.
- Anything that buries the product photography behind UI chrome.

## Design Principles

1. **Product imagery leads.** The photography and video are the hero; chrome stays quiet
   and gets out of the way.
2. **Quiet luxury chrome.** Monochrome controls, generous radii, restrained type. Hardware
   accents (like real Coach hardware) are small and intentional, never decorative.
3. **One-thumb commerce.** The purchase bar lives in the reachable zone and never moves
   out from under the user. Buying is always one tap away.
4. **Editorial restraint.** Whitespace and rhythm over density. Show fewer things, larger.
5. **Feel is a feature.** Smooth, state-conveying motion only; nothing the shopper has to
   wait through. Performance and responsiveness are part of the luxury.

## Accessibility & Inclusion

- WCAG 2.1 AA: text and interactive controls meet contrast minimums against their surface.
- Touch targets at least 44x44px; primary actions larger and bottom-anchored.
- All product, social, and partner imagery carries meaningful alt text.
- Respect `prefers-reduced-motion`: video does not autoplay with motion; transitions reduce
  to opacity/instant.
- Do not rely on color alone for state; pair with shape, label, or icon.
