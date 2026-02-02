# Vera Dashboard

Task management dashboard for tracking projects and todos.

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Add New Project
3. Import the repo
4. Deploy (zero config needed)

## Local Development

```bash
npm install
npm run dev
```

## Structure

- `data/tasks.json` — Task data (I can read/write this programmatically)
- `app/page.js` — Main dashboard UI
- Columns: Todo → In Progress → Done

## For Vera

I check this during heartbeats and:
- Surface overdue tasks
- Flag stale items (>3 days in progress)
- Summarize what's coming due
