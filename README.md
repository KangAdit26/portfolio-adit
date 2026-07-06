# Adithya Eka Pramudita — Premium Portfolio

This portfolio is built as a static HTML/CSS/JavaScript website for ERP, SAP, IT Consultant, Business Analyst, and related roles.

## Run locally

1. Open this folder in VS Code.
2. Install the Live Server extension if needed.
3. Right-click `index.html` and choose **Open with Live Server**.

## Project section behavior

The main Projects section only displays concise summaries. Click a project title to open the complete case study detail in a modal.

Each project detail includes:
- Project overview
- Key responsibilities
- Deliverables / features
- Impact / outcome
- Skills & tools
- Swipeable project images

## Replace project images

Each project has its own image folder inside:

```text
assets/projects/
```

Current folders:

```text
sap-t4v/
pts-stream/
gcas/
dbl-dashboard/
sicatat/
pomodoro/
laundry-app/
```

Each folder contains three placeholder images:

```text
01-overview.png
02-workflow.png
03-output.png
```

To replace the images, overwrite the placeholder files with your real screenshots using the same filenames. The carousel will update automatically.

## Add more images to a carousel

Add another image to the relevant project folder, for example:

```text
04-extra.png
```

Then open `index.html`, find the project detail, and copy one existing `<figure class="carousel-slide">...</figure>` block. Change the image filename to your new file.

## Contact form

The contact form uses `mailto:`. When visitors click Send Message, it opens their email app with the message filled in.
