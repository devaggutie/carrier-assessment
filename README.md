# Furnace Control Status Code Reference

The goal was to take the svg file containing two dense tables and turn it into a responsive, accessible webpage that's much easier to use on both desktop and mobile devices.

I rebuilt the content using semantic HTML tables so the information can be searched, read by screen readers, and viewed comfortably on any screen size.

Live Demo:
https://devaggutie.github.io/carrier-assessment/
---

## The Challenge

The original service label contains two large tables:

* A status code reference table
* A main menu reference table

As an image, the information is difficult to read on a phone, impossible to search, and not accessible for users relying on assistive technology.

The goal was to keep all of the original information while making it much more usable across different devices and browsers.

---

## My Approach

I wanted to keep the solution simple while focusing on usability, responsiveness, and accessibility.

Some of the features include:

* Semantic HTML tables
* Mobile-first responsive design
* Desktop layout that keeps the familiar table format
* Mobile layout that converts rows into easy-to-read cards
* Search/filter functionality for both tables
* Screen reader support using captions, labels, and ARIA live regions
* Reduced motion support
* Lightweight JavaScript

The responsive layout is handled entirely with CSS. JavaScript is only used to improve the experience with search functionality and a small data validation check that prevents duplicate or empty rows from being displayed.

---

## Design Decisions

I chose to keep the desktop experience as a traditional table since it's the easiest way to scan and compare information when there's enough screen space.

On smaller screens, each table row becomes its own card. This removes the need for horizontal scrolling and makes the information much easier to read on a phone.

I also kept the styling neutral. Colors, fonts, and spacing are all controlled through CSS variables so the page could easily be adapted to fit an existing brand or design system.

---

## Accessibility

Accessibility was considered throughout the project.

Features include:

* Semantic HTML tables
* Proper table captions and column headers
* Screen reader friendly labels
* Keyboard accessible search inputs
* Live result counts using ARIA
* Visible focus indicators
* Support for users who prefer reduced motion
* High-contrast color choices

---

## Project Structure

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
├── README.md
└── NOTES.md
```
