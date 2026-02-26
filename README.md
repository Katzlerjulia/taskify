# Welcome to TodaysTodos

TodaysTodos is a minimalistic, easy to use todo list where you can manage and plan the things you need to do today!

## Design

The first thing I did was to look for inspiration for my app. I felt really inspired by the colors and simple design AirBnb used, so I thought I would work with something similar to that. I started making a figma design. I added all the colors I wanted to use, and components I knew I needed. Then I started working on the layout and overall design of the app.

[Link to Figma](https://www.figma.com/design/J1X2dpA910LLAuXUscchy2/To-do-app?node-id=0-1&t=XiKy0p610fbAR52n-1)

## Features

- Add, edit, and delete tasks
- Mark task as completed
- Star tasks that you want to focus extra on
- Filter tasks by All, Pending, and Completed
- Tasks are saved in localStorage

## Tech stack

- SvelteKit
- TypeScript
- Tailwind CSS

## Design decisions

- **Store**: I used a Svelte writable store because it kept the code easy to read and use. Instead of having to send props and events between components and back and forth to +page, I keep all logic in the store, where components can share the array variable "tasks"

- **localStorage**: I'm using localStorage to save my tasks locally.

- **Component structure**: I'm using reusable components such as Button, Checkbox, Card, InputField, form so that I keep the code minimal in +page.svelte and to make it easier to continue building on in the future.

- **Mobile-version**: I made it possible to use on mobile too, that needed some different design choice because for example, hover won't work. So on my taskCards, the icons are always visible. And I moved down the date for mobile version as it became a little messy having it at the top like on desktop.

## How to Run locally

```bash
git clone https://github.com/Katzlerjulia/taskify.git
cd taskify
npm install
npm run dev
```

Then open http://localhost:5173
