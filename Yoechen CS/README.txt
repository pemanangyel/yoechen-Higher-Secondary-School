
Yoechen Central School - Static Website
--------------------------------------
How to deploy: upload this repository to GitHub and enable GitHub Pages (branch: main or gh-pages).

Gallery management:
- Upload images to folders under assets/images/gallery/<year>/ using GitHub web UI.
- After uploading or deleting images, edit assets/gallery.json to add/remove the file paths (relative paths).
  Example gallery.json structure:
  {
    "2025": ["assets/images/gallery/2025/img1.png", "assets/images/gallery/2025/img2.jpg"],
    "2024": ["assets/images/gallery/2024/img1.jpg"]
  }
- The Gallery page auto-loads images listed in gallery.json.

If you want fully automatic gallery (no manual JSON update), I can add a GitHub Action to rebuild gallery.json from the directory contents — tell me and I'll implement it.
