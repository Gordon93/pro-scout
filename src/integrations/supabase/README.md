# Supabase integration

This file shows a minimal example of how to use the Supabase client created in `client.ts`.

Example:

```ts
import supabase from './client'

async function fetchPlayers() {
  const { data, error } = await supabase.from('players').select('*')
  if (error) throw error
  return data
}
```

Set your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the project `.env` before running the dev server.
