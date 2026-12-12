# CCCS 101 E-Portfolio

My e-portfolio as a first-year BS Computer Science student at Camarines Sur Polytechnic Colleges. I want to become a web developer and work in cybersecurity.

**Student:** Mark Nhel Jade Boque
**Section:** BSCS 1A
**GitHub repository:** https://github.com/marboque-lang/cccs101-portfolio
**Live site:** https://marboque-lang.github.io/cccs101-portfolio/

## Pages

- index.html: Home page with my goals, search box, and featured learning areas
- about.html: Profile, program details, and skills
- projects.html: my final project ParaPo (Systems CLI, with a ZIP to download), then 18 artifacts with context and lessons learned in four sections: Computational thinking, Systems and the command line, Cybersecurity and Networking, and Web development. Each one opens full size in its own window
- domains.html: Computing in two fields, one emerging technology, and a local technology need with a weekly fare example
- reflections.html: Ethics, digital citizenship, and growth reflections
- contact.html: Accessible contact form and links

## Structure

```
css/style.css     one stylesheet with design tokens at the top
js/store.js       saved data: projects, pins, validation
js/sidebar.js     sidebar toggle, Pinned and Recents lists, home pinned cards
js/projects.js    project cards, add form, pin, delete, copy HTML
js/viewer.js      full-size window for a whole project, one picture, or one code block
js/search.js      search box (searches only this site)
js/theme.js       light and dark theme (saved in the browser)
assets/images/    photo, favicon, the ParaPo banner (PNG) and three artifact diagrams (SVG)
downloads/        parapo-fare-log.zip, the ParaPo program that the Systems CLI card offers to download
```

## Viewing a project in full

On the Projects page, every artifact has three ways to open it on its own:

- Click the picture, or press the "Enlarge" button, to see only that picture, as large as the screen allows.
- Press "Expand" on a code block to read all of the code without scrolling, and use "Copy code" to copy it.
- Press "View whole project" to see the title, source, picture or code, what I did, and what I learned. Use Previous and Next to move between projects.

Press Esc, the Close button, or click outside the window to close it. The window uses the built-in `dialog` element, so the keyboard stays inside it while it is open. Without JavaScript the projects are still shown in full on the page.

## ParaPo download

The Systems CLI card at the top of the Projects page offers `downloads/parapo-fare-log.zip`. It holds the whole ParaPo program (Python files, sample data, tests and documents). To run it: unzip the file, open a terminal in the `fp_boque_parapo_fare_log` folder, and type `python main.py`. It needs Python 3.12 or newer and a terminal at least 125 columns wide, and it uses only the Python standard library. All the names in its sample data are fictional.

## Adding a project

Open projects.html and use "Add a project". Projects are saved in the visitor's own browser (localStorage), so they are not shared. To publish one for everyone, press "Copy HTML" on its card and paste the result into projects.html, inside the "My projects" grid.

## Testing

- Layout: no sideways scrolling and no broken images at 320, 375, 768 and 1280 px, in Chromium.
- Keyboard: the first Tab stop is the skip link on every page, every code block can be scrolled, and the project window keeps focus inside it.
- Scripted checks: a structure script (doctype, lang, one h1, heading order, unique ids, alt text, labels, links) and a Playwright run of 326 checks, including the project window. After ParaPo was added, a second Playwright run checked all six pages at four widths, axe-core (0 violations, dark and light theme), 105 internal links and anchors, the ZIP download, search, and the new section name.
- Contrast: every text and background pair in both themes is at least 4.5 to 1.
- Validators and Lighthouse: the W3C Nu Html Checker reports no errors or warnings on all six pages and no CSS errors, and Lighthouse gives 100 for Performance, Accessibility, Best Practices and SEO on every page.
- Second browser and real phone: PASS on all six pages.
- The results, the screenshots, and the bugs and fixes are in the `evidence` folder, in `qa-log.md`.

## Release

This version of the portfolio, with ParaPo, the project viewer, the new section name and the updated reflections, is marked with the Git tag `v1.0`.
