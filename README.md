# 🎓 CollegeFinder

A modern college discovery platform built with Next.js, Prisma, PostgreSQL, and TypeScript.

CollegeFinder helps students search, compare, and explore colleges based on ratings, fees, placements, and location.

---

## 🚀 Features

### 🔍 College Search

* Search colleges by name
* Search by city or state
* Instant filtering

### 📊 College Comparison

* Compare multiple colleges
* View ratings, fees, and placement statistics

### ⭐ College Details

* Detailed college information
* Courses offered
* Placement records
* Student reviews

### 👤 Authentication

* User Registration
* User Login
* JWT Authentication

### 🎯 Smart Filters

* College Type (Government / Private / Deemed)
* Minimum Rating
* Sort by Fees
* Sort by Rating
* Sort by Name
* Sort by Establishment Year

### 📱 Responsive Design

* Mobile Friendly
* Tablet Friendly
* Desktop Friendly

---

## 🛠 Tech Stack

### Frontend

* Next.js 16
* React
* TypeScript
* Tailwind CSS

### Backend

* Next.js API Routes
* Prisma ORM

### Database

* PostgreSQL
* Neon Database

### Authentication

* JWT
* bcryptjs

### Deployment

* Vercel

---

## 📂 Project Structure

```bash
app/
├── api/
│   ├── auth/
│   └── colleges/
├── colleges/
├── compare/
├── login/

lib/
├── auth.ts
├── prisma.ts

prisma/
├── schema.prisma
├── seed.ts
└── migrations/
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/Skiran321/college-Finder.git
```

Move into the project:

```bash
cd college-Finder
```

Install dependencies:

```bash
npm install
```

Configure environment variables:

```env
DATABASE_URL=your_database_url
JWT_SECRET=your_secret_key
```

Generate Prisma Client:

```bash
npx prisma generate
```

Run migrations:

```bash
npx prisma migrate deploy
```

Seed the database:

```bash
npx prisma db seed
```

Start development server:

```bash
npm run dev
```


