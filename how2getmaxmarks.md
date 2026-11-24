claude said to do all this stuff:

Required pages
```
index.html (home)
Team page (names, bio, role, responsibilities, contributions)
Newsletter signup form (first name, last name, email, comments, at least)
1 to 3 pages presenting your chosen SDGs
Hard rules (lose marks if you break these)
No hardcoded content in the HTML. All visible text lives in JSON files and is loaded with fetch() on page load.
External CSS and JS only. No inline styles, no embedded <script> code.
No jQuery, no React/Angular, no SASS.
Semantic HTML (<header>, <nav>, <main>, <section>, <footer>, not divs everywhere), no deprecated tags.
Validate your HTML and CSS (W3C validators). They may ask you to show this in the demo.
Use classes and ids, and a sensible colour scheme.
Don't copy the look of the UN site.
Relative links only, so it runs anywhere.
Backend requirements
Express, serving static files.
GET for reading data, never write in a GET. POST for saving, never use it to display a page. No query parameters on POST.
Receive form data without errors, save it to a JSON file on the server.
Send an acknowledgement back that the page displays (success or failure message).
Do validation and sanitisation of form input (it's explicitly in the rubric).
Extra marks (the "desirable" bits)
Use EJS or Pug templating.
Send a confirmation email after signup (Nodemailer is the usual route).
The rubric gives 20% for extra researched features that improve usability or performance. Ideas: dark mode toggle, search or filter on the SDG pages, client-side form validation with live feedback, keyboard accessibility and ARIA labels, a skip link, responsive layout, lazy-loaded images, a duplicate-email check, an admin view of signups.
```
