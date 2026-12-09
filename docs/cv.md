# Maintaining the CV

The public CV remains at `/cv`. The web page and PDF use the same Vue template and TypeScript content. There is no PDF service, image export or additional dependency.

## Content

- `src/data/cv.ts`: employment history, grouped achievements, skills, independent products and education.
- `src/data/portfolio.ts`: shared positioning and technical-tool groups. The CV and portfolio use the same opening summary.
- `src/data/peerReviews.ts`: the unchanged full recommendation. The CV selects verified verbatim excerpts; the homepage offers the full version in an expandable section.
- `src/config/profile.ts`: name, title, contact details and links.
- `src/views/CvView.vue`: structure and the print action.
- `src/assets/styles/cv.css`: screen, responsive and A4 print layouts.

Recruitment experience spans Fruugo, Incommunities and networx. Do not describe the Fruugo recruitment count as a career total. Keep role titles and dates factual. Add certifications only when held.

## Saving a PDF

1. Open `/cv` after running or deploying the portfolio.
2. Select **Print / save as PDF**, beside **Back to portfolio**.
3. Choose **Save as PDF**, **A4**, **100% scale**, no margins and turn off browser headers and footers. Enable background graphics to retain the paper colour, if desired.
4. Check the page count and preview before saving. The current content is intended for two pages. Content additions or different system fonts can change pagination.
5. Check that the PDF text can be selected, copied and searched. Keep the text-based export, rather than converting pages to images.

The CV has one layout, with experience alongside skills and tools on desktop and in print. On smaller screens it becomes a readable single column. Print controls are excluded from the PDF.

## Evidence and positioning

Use Lead Product Designer (UX) for the CV and portfolio title. Display the Fruugo role as Lead Product Designer (UX), official title Lead UI UX Designer. Use the requested specialism: AI-ready design systems, accessibility and AI products. Keep this wording aligned across the shared profile, introduction and metadata.

Leadership scope was confirmed by Matt on 9 December 2026: six designers across networx (two), Incommunities (one) and Fruugo (three across his tenure), supporting up to two at a time. He also confirmed supporting a colleague’s progression to Lead UX Designer, and reduced repetitive production work for both Design and Marketing through campaign workflows. Do not turn these into formal line-management or quantified efficiency claims.

Public platform context must remain dated: Fruugo reports 300 million website visits in 2025, not 300 million unique users or an undated annual result. A component contrast calculation is evidence of that reviewed fix, not proof of complete accessibility compliance or deployment everywhere.

Do not restore internal performance figures, internal targets or restricted operational details. Cover letters and job-board profiles are maintained outside this project and need their own review before use. A lack of interview invitations alone does not establish an ATS or CV-content failure. Keep the existing two-column export unless a separate format is explicitly requested; compare extraction methods before diagnosing reading-order problems.
