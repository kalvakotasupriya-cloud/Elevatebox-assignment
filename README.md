# ElevateBox Document Workflow

## Tech Stack

- Next.js 16
- TypeScript
- Prisma ORM
- SQLite
- Tailwind CSS

## Features

- User Authentication
- Role-Based Access Control
- Document Creation
- Submit for Review
- Approve/Reject Documents
- Publish Documents
- Version Control
- Audit Logs

## Workflow

DRAFT → SUBMITTED → APPROVED → PUBLISHED

## Installation

```bash
npm install
```

```bash
npx prisma migrate dev
```

```bash
npm run dev
```

## User Roles

- **Author**: Create and submit documents.
- **Reviewer**: Approve or reject submitted documents.
- **Admin**: Publish approved documents and view audit logs.

## Database

- SQLite
- Prisma ORM

## Author

Sai Supriya Kalvakota