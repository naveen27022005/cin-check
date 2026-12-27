# **Cursor Spotlight Grid Effect**

[https\://gemini.google.com/app/2b3aea795a4be357](https://gemini.google.com/app/2b3aea795a4be357)

*User prompt: In this video, did you observe the transition in the backgroung when the cursor moves in the background?*

Response: Yes, I saw it clearly—it’s a **cursor-following spotlight (radial mask) effect** on the repeating plus-sign (+) grid background of the Filesure homepage:

> * **Grid visibility:** Across most of the screen, the \+ symbols are very faint or completely faded into the white background. As the cursor moves, a soft circular cluster of \+ signs right around the pointer becomes **sharper, darker, and more visible**, smoothly fading back out as the cursor moves away.  
> * **Color tint transition:** The revealed \+ grid also carries a subtle **lavender/purple tint** when the cursor is on the left side and shifts to a **warm peach/pinkish tint** toward the right side, blending into the ambient background gradient.

This is typically built with a **CSS radial-gradient mask** (mask-image / \-webkit-mask-image) whose center coordinates (--x, \--y) update dynamically on mousemove—or on an HTML5 \<canvas\> layer—so it feels smooth and lightweight without hurting page performance.

Would you like a ready-to-use React \+ Tailwind snippet to add this exact interactive \+ grid background effect to your CIN & LLPIN Checker app?

---

*User prompt: So, give the prompt to make this effect in the page, so that when i paste in anti-gravity, it should make it flawlessly*

Response: Here is a copy-paste prompt tailored specifically for **Anti-Gravity** so it adds the exact interactive \+ grid cursor-spotlight effect to your **React \+ Vite \+ TypeScript \+ Tailwind CSS** CIN & LLPIN Checker without breaking any of your existing layout or mobile responsiveness:

`Add an interactive cursor-following spotlight (radial mask) effect on the repeating plus-sign (+) grid background of the hero section, matching the filesure.in aesthetic, without modifying any existing app logic, validation, or layout structure.`

`REQUIREMENTS:`  
``1. Create a reusable background component at `src/components/InteractivePlusGrid.tsx` (and mount it behind the hero/page content with `pointer-events-none` and `fixed` or `absolute inset-0 -z-10`).``  
`2. Base ambient background:`  
   ``- Pure white canvas (`#FFFFFF` / `#FAFAFC`).``  
   ``- Soft ambient gradient glow fading from light lavender/purple (`#EDE4F7`) on the top-left to warm peach/blush (`#FCECE4`) on the top-right, blending smoothly into white at the bottom.``  
``3. Two-layer SVG repeating plus-sign (`+`) grid (using lightweight inline SVG data URIs or background pattern, tile size ~28px–36px, crisp thin stroke):``  
   ``- **Base layer (always visible):** Very faint light-grey `+` signs (`opacity: 0.25`, subtle grey `#D1D5DB`) so the page still looks textured on mobile/touch devices or when the mouse leaves the window.``  
   ``- **Spotlight layer (cursor-revealed):** Sharper, darker `+` signs rendered with a smooth horizontal gradient tint from lavender/purple (`#9B51B5`) on the left side to warm peach/pink (`#E8927C` / `#F0A590`) on the right side, matching the ambient background gradient.``  
`4. Smooth cursor tracking & radial mask:`  
   ``- Track `pointermove` / `mousemove` on `window` using `requestAnimationFrame` and CSS custom properties (`--mouse-x`, `--mouse-y`) on the container element so React never re-renders on every mouse move (zero performance overhead).``  
   ``- Apply `mask-image` and `-webkit-mask-image` to the spotlight layer:``  
     `` `radial-gradient(240px circle at var(--mouse-x) var(--mouse-y), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.35) 55%, transparent 100%)` ``  
   ``- Smoothly fade the spotlight layer's opacity to `0` when the cursor leaves the browser window (`mouseleave`), and fade it back to `1` on `mouseenter`.``  
`5. Mobile & accessibility handling:`  
   ``- Hide or disable the cursor spotlight mask on touch-only devices using `@media (hover: none)` so mobile phones simply display the clean, faint base `+` grid with the soft lavender-to-peach gradient.``  
   ``- Respect `prefers-reduced-motion: reduce`.``  
   ``- Ensure all interactive elements (textarea, buttons, filter tabs, tables/cards) remain fully clickable above the background with proper `z-index`.``

``Integrate `<InteractivePlusGrid />` into `App.tsx`, verify there are zero TypeScript or Tailwind warnings, and log this change in a new `.md` file inside the `ai-chats/` folder (e.g., `ai-chats/interactive-grid-effect.md`).``

Just paste that straight into Anti-Gravity—it uses CSS custom properties \+ requestAnimationFrame so the effect stays buttery smooth with zero React lag, adapts nicely to phones, and automatically logs the update inside your ai-chats/ folder.

---

