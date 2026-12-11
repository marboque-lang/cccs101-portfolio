# CCCS 101 E-Portfolio

My e-portfolio as a first-year BS Computer Science student at Camarines Sur Polytechnic Colleges.

**Student:** Mark Nhel Jade Boque
**Section:** BSCS 1A
**GitHub repository:** https://github.com/marboque-lang/cccs101-portfolio
**Live site:** https://marboque-lang.github.io/cccs101-portfolio/

## Pages

- index.html: Home page with featured learning areas
- about.html: Profile, program details, and skills
- projects.html: Curated artifacts with context and lessons learned
- domains.html: Computing in two fields, one emerging technology, and a local technology need
- reflections.html: Ethics, digital citizenship, and growth reflections
- contact.html: Accessible contact form and links

## Structure

```
css/style.css     one stylesheet with design tokens at the top
js/store.js       saved data: projects, pins, validation
js/sidebar.js     sidebar toggle, Pinned and Recents lists, home pinned cards
js/projects.js    project cards, add form, pin, delete, copy HTML
js/search.js      search box (searches only this site)
js/theme.js       light and dark theme (saved in the browser)
assets/images/    photo and three artifact diagrams (SVG)
```

## Adding a project

Open projects.html and use "Add a project". Projects are saved in the visitor's own browser (localStorage), so they are not shared. To publish one for everyone, press "Copy HTML" on its card and paste the result into projects.html, inside the "My projects" grid.

## Testing

- HTML: all six pages pass the W3C Nu Html Checker with no errors or warnings. CSS: `css/style.css` passes the W3C CSS Validation Service with no errors.
- Layout: no sideways scrolling and no broken images at 320, 375, 768 and 1280 px.
- Keyboard: the first Tab stop is the skip link on every page, and every code block can be scrolled with the keyboard.
- Accessibility: axe-core reports 0 violations, and Lighthouse Accessibility is 100 on all six pages.
- Bugs and fixes are listed in `evidence/qa-log.md`.

## Release

The version shown in the demonstration video is the Git tag `v1.0`.
