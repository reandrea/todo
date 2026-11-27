# To-do list

A small to-do list that lives in your browser, designed as a yellow sticky note. Built with HTML, Tailwind CSS and plain JavaScript, no frameworks and no backend.

Live demo: https://reandrea.github.io/todo/

## Features

- Add, edit and delete tasks; mark them as done with a pen stroke
- Filters: all, to do, done (the choice is remembered)
- Counter of tasks to do and done
- Confirmation before clearing the whole list
- Italian or English, chosen automatically from the browser language
- Tasks are saved in `localStorage`: nothing is sent anywhere
- Accessible: fully usable with the keyboard, visible focus, screen reader labels, 44px touch targets
- Respects `prefers-reduced-motion`

## Run it

Open `index.html` in a browser, or serve the folder with any static server.

## Edit the styles

The CSS is generated with Tailwind CSS v4 from `src/css/input.css`:

```bash
npx @tailwindcss/cli -i ./src/css/input.css -o ./src/css/output.css --minify
```

Fonts (Caveat and Nunito, SIL Open Font License) are self-hosted in `src/font/`. Icons by [Font Awesome](https://fontawesome.com/).
