# Women Support and Awareness Portal (MERN)

## Run locally (Node 20+, MongoDB or Atlas)
    cd server && npm install && cp .env.example .env   # edit values
    npm run seed && npm run dev
    cd ../client && npm install && cp .env.example .env && npm run dev

## API
| Method | URL | Login |
|---|---|---|
| POST | /api/auth/login | No |
| GET | /api/resources?category=&search= | No |
| GET | /api/resources/:id | No |
| POST | /api/resources | Yes |
| PUT / DELETE | /api/resources/:id | Yes |

## Postman tests
Log in, then send `Authorization: Bearer <token>`. Check: wrong password (401), add without token (401), short description (400), bad URL (400), unknown id (404).

## Deploy
1. Atlas: create a free cluster and copy the connection string into MONGO_URI.
2. Render: root `server`, build `npm install`, start `npm start`, add the .env values. Run the seed once from your computer against Atlas.
3. Vercel: root `client`, set VITE_API_URL to `https://<your-api>/api`.
4. Set CLIENT_URL on Render to the Vercel URL (no trailing slash).

## AI usage (complete after testing)
| Task | Prompt used | How I checked it |
|---|---|---|
| Code generation | "Build a Women Support and Awareness Portal using the MERN Stack" with the full requirements | |
| README | Same prompt | |
| Debugging | | |

Verify all helpline numbers, links and scheme details on official sites before publishing.
