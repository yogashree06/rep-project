# Freshersworld TS Backend

TypeScript + Express + MongoDB backend implementing Activity Points, Levels, and Weekly Leaderboard.

## Setup

1. Create a `.env` file:

```
MONGODB_URI=mongodb://127.0.0.1:27017/freshersworld
JWT_SECRET=change_me
PORT=4000
```

2. Install and run:

```
npm install
npm run dev
```

## APIs

- POST `/points/add` { userId, activityType }
- GET `/points/status/:userId`
- GET `/points/history/:userId`
- POST `/rewards/redeem` { userId, rewardName }
- GET `/rewards/catalog`
- GET `/leaderboard/current`
- GET `/leaderboard/user/:id`

Protected with Bearer JWT. Token `sub` must equal the userId.

## Cron

- Weekly leaderboard aggregation runs every Sunday at 00:00 (server time).
