# School Result Portal

A responsive, dependency-free demonstration school result portal built with HTML, CSS, and JavaScript.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server. The sample result can be found with:

- Roll number: `GF-1001`
- Registration number: `REG-2025-1001`
- Class: `Class 10`

The demo dashboard can add, edit, and delete fictional results and manage examination classes. Changes are saved to the current browser's local storage.

## Deploy on GitHub Pages

The included GitHub Actions workflow deploys the site on every push to `main`. Once the workflow completes, open **Settings → Pages** to find the public site URL. You can also run the workflow manually from the repository's **Actions** tab.

## Privacy and security

All included student and family names are fictional. This is a static front-end demonstration, not a secure result system. GitHub Pages cannot safely manage private student records: a real school portal needs server-side authentication and authorization backed by a protected database. Never publish real student information in client-side code or a public repository.
