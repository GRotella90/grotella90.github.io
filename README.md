# Website of Giuseppe Rotella

Plain HTML, CSS and a little JavaScript. There is no build step: the files here are the website.

- `index.html`: main page
- `impressum/index.html`: legal notice
- `privacy/index.html`: privacy note

## View it locally

```
python -m http.server 4173 --bind 127.0.0.1
```

Then open http://127.0.0.1:4173/.

## Before launch

Search all files for these terms and replace them. When none is left, every placeholder is filled.

- `PLACEHOLDER`: missing details
- `example.com`: booking link and email address
- `VIDEO-ID`: YouTube IDs
- `photo-placeholder.svg`: use `photo.jpg`, and update the alt text

## Font

Schibsted Grotesk, SIL Open Font License 1.1, see `assets/fonts/OFL.txt`.
