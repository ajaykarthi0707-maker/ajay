# Portfolio database

Only the **Skills** section is stored in PostgreSQL (`portfolio_db`, Docker
container `portfolio-postgres`). Every other section (profile, About,
education, languages, projects, contact) is written directly in
`app/page.tsx` and `app/components/About.tsx`. The website reads skills on
the server; nothing about the database reaches the browser.

| File | Purpose |
|---|---|
| `schema.sql` | Tables, keys, indexes, `updated_at` triggers. Safe to re-run. |
| `seed.sql` | Initial content. Safe to re-run: existing rows are skipped. |
| `backups/` | Local `pg_dump` files. Git-ignored. |
| `../lib/db.ts` | Connection pool (reads `DATABASE_URL` from `.env.local`). |
| `../lib/portfolio.ts` | The skills query, shared by the page and `/api/skills`. |

## Tables used by the site

```
skill_categories ─< skills      (skills.category_id → skill_categories.id)
```

`sort_order` controls display order (categories, and skills within a category).

## Editing skills

Change rows and reload the page; no rebuild is needed.

```sql
-- add a skill at the end of "Web Technologies"
INSERT INTO skills (category_id, name, sort_order)
SELECT id, 'React', 4 FROM skill_categories WHERE name = 'Web Technologies';

-- view everything in display order
SELECT c.name AS category, s.name AS skill, s.sort_order
  FROM skills s JOIN skill_categories c ON c.id = s.category_id
 ORDER BY c.sort_order, s.sort_order;
```

## API

`GET /api/skills`: skill categories with their skills, in display order.

## Commands (PowerShell, from the project folder)

Credentials are read from `.env.local`, so they never appear on the command line.

```powershell
# Apply schema / content to a fresh database
Get-Content db\schema.sql -Raw | docker exec -i portfolio-postgres sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v ON_ERROR_STOP=1'
Get-Content db\seed.sql   -Raw | docker exec -i portfolio-postgres sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -v ON_ERROR_STOP=1'

# Back up
docker exec portfolio-postgres sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB"' > "db\backups\portfolio_db-$(Get-Date -Format yyyyMMdd-HHmmss).sql"

# Open a SQL prompt
docker exec -it portfolio-postgres sh -c 'psql -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Never run `docker compose down -v`: it deletes the `portfolio-postgres-data` volume.

## Browsing the database in VS Code

1. Install the **PostgreSQL** extension by Microsoft (`ms-ossdata.vscode-pgsql`).
2. Open the PostgreSQL view in the Activity Bar and choose **Add Connection**.
3. Enter:
   - Server name: `localhost`
   - Port: `5432`
   - Database: `portfolio_db`
   - User name: `portfolio_user`
   - Password: the `POSTGRES_PASSWORD` value from `.env.local`
   - Authentication: Password, and choose to save it (stored in VS Code's
     secure storage, not in the project).
4. Expand **portfolio_db → Schemas → public → Tables** to see tables, columns,
   keys and rows. Right-click a table for **Select Top 1000**, or open a new
   query editor to run SQL.

The connection lives in your VS Code user profile, so nothing is written to
Git-tracked files.
