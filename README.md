# Developers Community Backend

Express + MongoDB backend API for a developer community/blog platform.

## Tech Stack
- Node.js
- Express
- MongoDB + Mongoose
- bcrypt (password hashing)
- multer (image upload)
- cors, dotenv

## Project Structure
- `index.js` - app bootstrap, DB connection, middleware, routes
- `routes/` - auth, users, posts, categories APIs
- `models/` - Mongoose models (`User`, `Post`, `Category`)
- `images/` - uploaded images (served statically at `/images`)
- `.env.example` - environment variable reference

## Environment Variables
Create a `.env` file in the project root:

```env
MONGO_URL=mongodb://127.0.0.1:27017/dev-community
PORT=5000
```

The app reads `MONGO_URL` first and falls back to `MONGODB_URI` if present.

## Installation & Run
```bash
npm install
npm start
```

Server starts on `http://localhost:5000` by default.

## API Base URL
`/api`

## Endpoints

### Auth (`/api/auth`)
- `POST /register` - create account
- `POST /login` - login with `username` and `password`

### Users (`/api/users`)
- `PUT /:id` - update user (requires `userId` in body matching `:id`)
- `DELETE /:id` - delete user and that user's posts (requires `userId` match)
- `GET /:id` - fetch user by id (password omitted)

### Posts (`/api/posts`)
- `POST /` - create post
- `PUT /:id` - update post (requires matching `username`)
- `DELETE /:id` - delete post (requires matching `username`)
- `GET /:id` - get single post
- `GET /` - get all posts
  - optional query params:
    - `?user=<username>`
    - `?cat=<categoryName>`

### Categories (`/api/categories`)
- `POST /` - create category
- `GET /` - list categories

### Upload (`/api/upload`)
- `POST /api/upload` - upload single file using form field `file`
- File name is taken from request body field `name`

## Static Files
Uploaded images are available at:
- `/images/<filename>`

## Notes
- CORS is currently configured for `http://localhost:5173`.
- This project currently has no automated tests configured.
