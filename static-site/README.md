# Fitkhao static marketing site

Plain HTML/CSS/JS pages built from the 2026 investor pitch deck:

- `index.html`: hero, how it works, conditions, traction, team, and three contact forms (investor / franchisee / customer)
- `investors.html`: full investor detail (financials, cases, terms, cap table, risks)
- `forms.js`: set the three inbox addresses in the `INBOX` object (forms send through formsubmit.co; each inbox owner confirms once by email)

Adding this folder does not change the live site. GitHub Pages currently serves `/docs` (the Angular build).
To publish this static site instead, copy these files into `/docs` (keep `CNAME`), or point Pages at a folder containing them.
Before publishing, review `investors.html`: it includes the shareholder table.
