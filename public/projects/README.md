# Project Images Needed

The placeholder projects in `src/data/projects.js` reference images at:

```
/public/projects/project-01.jpg
/public/projects/project-02.jpg
/public/projects/project-03.jpg
/public/projects/project-04.jpg
/public/projects/project-05.jpg
/public/projects/project-06.jpg
```

Add screenshots or mockups of your real projects with these filenames,
or update the `image` field in `src/data/projects.js` to match whatever
filenames/paths you use.

## Recommendations
- Aspect ratio: 16:9 or 4:3 works best with the card layout
- Resolution: 1200x800px is a good balance of quality and file size
- Format: `.jpg` or `.webp` (webp is smaller — just update the extension in `projects.js` too)

If an image is missing, the card will simply hide the broken image and still
display the title, description, and buttons — so the site won't break, it'll
just look incomplete until you add real screenshots.
