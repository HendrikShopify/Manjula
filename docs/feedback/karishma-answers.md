# Open points to explain to Karishma

Only points that are still open and need an explanation. Built and closed points are not listed.

## Product page: "Pairs great with" at the bottom of each product page

- The "Product tiles" section from the landing page already exists (product cards with the hover video).
- Plan: add it at the bottom of every product page with the heading "Pairs great with". It shows the 4 other products automatically, never the product you are on.
- Needs a small code change first (skip the current product, max 4 cards).

## Subscription and About: her mockup for the top of the page

- Her mockup (text above the video, serif in the heading, left aligned, video full width below) is a new layout.
- Plan: design it in Figma first, then build it as its own section for Subscription and About.
- The spacing and text size on the current version are already tightened.

## Spacing between sections: you can set it yourself now

- Every section now has its own spacing settings. Online Store > Themes > Customize, click a section, scroll to **Spacing** at the bottom of its settings.
- There are four settings: **Top padding (mobile)**, **Top padding (desktop)**, **Bottom padding (mobile)**, **Bottom padding (desktop)**. Each one is None, Small, Medium or Large.
  - Mobile: Small 32px, Medium 48px, Large 64px (a bit more on tablets).
  - Desktop: Small 48px, Medium 80px, Large 120px.
- The gap you see between two sections is the bottom padding of the first plus the top padding of the next. So two sections on Medium give about 160px on desktop and 96px on mobile.
- We already tuned the spacing to your references: about 160px between sections on desktop (instead of up to 200px) and 64 to 112px on mobile.
- When you add, remove or move sections later, check the gaps around them and adjust these settings to your liking. Nothing needs to be coded.
- The full-width photo and video sections (the hero at the top of the page and the About video) have no spacing settings, because their height comes from the photo or video.

## Homepage video: taller on mobile, and you can set the shape yourself

- The video in the "Image with text: Centered" section on the homepage is now portrait (4:5) on mobile, so it looks more vertical. Desktop stays wide (16:9).
- You can change this yourself: Customize > Home page > Image with text: Centered. Use **Aspect ratio (mobile)** and **Aspect ratio (desktop)**. The options are Landscape 16:9, Landscape 4:3, Square 1:1, Portrait 4:5 and Portrait 9:16.
- The video fills the frame and is cropped from the centre, so keep the important part of the shot in the middle. A photo in this section follows the same settings.

## About: the full video for "Play video"

- She can do this herself: Online Store > Themes > Customize > About page > Video statement > Video > Change, upload the full video, Save. Screenshot: `about-video-statement-settings.png`.
- Note: this one video plays muted in the background and with sound on "Play video", so the full film also becomes the background. Export at 1080p for a faster load.
- Option for later: a separate "Full video" setting, so the background keeps the short loop and only "Play video" opens the full film. Small code change.

## Welcome pop-up: design ready for your review

- New pop-up for first-time visitors: **10% off the first order** when they sign up with their email. Screenshot: `welcome-popup-design.png`. Figma: Templates FINAL > Welcome pop-up.
- Desktop: photo on the left, text and form on the right, with a small extra photo above the heading. Mobile: photo on top, text and form below.
- Title "Welcome to MANJULA", a short line about the 10% code, the email field and a full-width **Get 10% off** button. **Close** at the top right, the same as in the ingredient pop-up.
- The photos are placeholders from the site. If you have better ones (a product or texture shot), send them.
- Please check the copy and the photos. After your OK we build it.
- Still open: the product page card "free mini when you add a second oil". It comes after the pop-up.

## Product tiles: the hover video on mobile

- Not possible in a good way. Phones have no hover, so the video would have to start when a tile scrolls into view, and it would then replace the whole background of the tile. Because the tiles are stacked, not a slider, every tile would switch to its video as you scroll past. This feels busy, and the packshot no longer reads well.
- So on mobile the tiles stay as they are: the clean packshot. The video stays a desktop hover effect.
