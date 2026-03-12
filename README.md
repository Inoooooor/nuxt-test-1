# Notes App - Nuxt.js 3/4

A simple notes application with todo lists built with Nuxt.js 3/4, Composition API, and Pinia for state management.

## Features

- **Two-page SPA**:
  - **Home Page**: View all notes with preview of tasks
  - **Edit Page**: Create/edit notes with full todo list functionality

- **Note Management**:
  - Create new notes
  - Edit note title and todos
  - Delete notes (with confirmation)
  - Navigate between notes

- **Todo Management**:
  - Add/remove todo items
  - Mark todos as complete/incomplete
  - Edit todo text (double-click or pencil icon)

- **Undo/Redo**:
  - `Ctrl+Z` / `Cmd+Z` - Undo last change
  - `Shift+Ctrl+Z` / `Shift+Cmd+Z` - Redo undone change

- **Data Persistence**: All data is saved to localStorage and survives page reloads

- **UI/UX**:
  - Responsive design (mobile-first)
  - Neutral color palette
  - Modal confirmations (no alerts)
  - Smooth animations and transitions
  - FontAwesome icons

## Tech Stack

- **Framework**: Nuxt.js 3/4
- **State Management**: Pinia
- **UI Components**: Nuxt UI
- **Icons**: FontAwesome 6
- **Styling**: SCSS/SASS
- **Containerization**: Docker & Docker Compose

## Getting Started

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up --build

# Access the application at http://localhost:3000
```

## Project Structure

```
├── assets/scss/          # SCSS stylesheets
│   └── main.scss
├── components/           # Vue components
│   ├── ModalDialog.vue   # Reusable confirmation modal
│   ├── NoteCard.vue      # Note preview card
│   ├── NoteForm.vue      # Note editing form
│   └── TodoItem.vue      # Individual todo item
├── pages/               # Application pages
│   ├── index.vue        # Home page (notes list)
│   └── note/
│       └── [id].vue     # Edit note page
├── stores/              # Pinia stores
│   └── notes.ts         # Notes store with CRUD & undo/redo
├── types/               # TypeScript types
│   └── index.ts         # Note & Todo interfaces
├── app.vue              # Root component
├── nuxt.config.ts       # Nuxt configuration
├── Dockerfile           # Docker build configuration
└── docker-compose.yaml  # Docker Compose configuration
```

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+Z` / `Cmd+Z` | Undo |
| `Shift+Ctrl+Z` / `Shift+Cmd+Z` | Redo |
| `Enter` (in edit input) | Save todo text |
| `Escape` (in edit input) | Cancel editing |

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

MIT
