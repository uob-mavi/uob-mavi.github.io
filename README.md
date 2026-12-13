# Bristol MaVi Research Group Website

Static website for [Bristol MaVi](https://uob-mavi.github.io) at the University of Bristol.

The site uses plain HTML, CSS, and vanilla JavaScript with no Jekyll or build tools required. All dynamic content lives in three files inside `data/`.

## Preview locally

You can open `index.html` directly in your browser (`file://`), or run a local web server:

```bash
python3 -m http.server 8000
```

## How to update content

### Add or update a person

1. Place a photo in `images/people/` (any aspect ratio works — portraits crop automatically).
2. Add or edit an entry in [`data/people.js`](data/people.js):

```json
{
  "name": "Jane Smith",
  "position": "gradstudent",
  "affiliation": "Dima Damen's Group",
  "avatar": "jane_smith.jpg",
  "website": "https://janesmith.github.io/"
}
```

Position values: `pi`, `postdoc`, `gradstudent`, `visiting`, `others` (on `index.html`), and `alumni_leader`, `alumni_ra`, `alumni_phd` (on `alumni.html`).

### Add a seminar

Add an entry to [`data/seminars.js`](data/seminars.js):

```json
{
  "date": "2026-11-10",
  "time": "2pm",
  "title": "Talk Title",
  "speaker": "Speaker Name",
  "affiliation": "Institution",
  "location": "Room, Building",
  "bio": "Optional short speaker biography...",
  "abstract": "Talk abstract...",
  "photos": ["2026-11-10-speaker-1.jpg"]
}
```

Place seminar visitor photos inside `images/seminars/` and list their filenames under `"photos"` to show clickable thumbnails beneath the seminar abstract. Future dates appear under **Upcoming seminars** automatically and move to **Past seminars** once the date passes.

### Add news

Add an entry to [`data/news.js`](data/news.js):

```json
{
  "date": "2026-10-15",
  "title": "Short headline",
  "summary": "Brief update text.",
  "link": "https://...",
  "linkLabel": "Read more"
}
```

All items appear newest-first on `news.html`.
