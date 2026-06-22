# 🍕 Eat 'n Split

A small bill-splitting app: keep a list of friends, track who owes whom, and
split shared meals. Built with **React 19**, **TypeScript**, **Vite**, and
**Tailwind CSS v4**.

## Features

- Add friends with a name and avatar
- Select a friend and split a bill, choosing who paid
- Running balance per friend (you owe / owes you / even)

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check and build for production
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Project structure

```
src/
├── components/
│   ├── AddFriendForm.tsx   # form to add a new friend
│   ├── Button.tsx          # reusable button (primary / secondary)
│   ├── Friend.tsx          # single friend row + balance
│   ├── FriendsList.tsx     # list of friends
│   └── SplitBillForm.tsx   # split-the-bill form
├── data/
│   └── initialFriends.ts   # seed data
├── types/
│   └── friend.ts           # Friend type
└── App.tsx                 # state + layout
```

## How balances work

Each friend has a `balance`:

- `> 0` — the friend owes you
- `< 0` — you owe the friend
- `= 0` — you're even

When you split a bill, the amount you covered for the friend is added to (or
subtracted from) their balance.
