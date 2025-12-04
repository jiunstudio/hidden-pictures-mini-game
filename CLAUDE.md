# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Hidden pictures mini-game (숨은 그림 찾기) - A web-based event game for finding hidden "햄구" characters. Built for a Korean food brand's promotional campaign to collect customer data through gamification.

**Target**: Mobile-first responsive web game with PC support

## Commands

```bash
npm run dev      # Start development server
npm run build    # TypeScript check + Vite production build
npm run lint     # ESLint check
npm run preview  # Preview production build
```

## Tech Stack

- **Framework**: React 19 with React Compiler (babel-plugin-react-compiler)
- **Build**: Vite 7
- **Styling**: Tailwind CSS v4 (via @tailwindcss/vite plugin)
- **Language**: TypeScript (strict mode)

## Architecture Notes

- Tailwind v4 uses the new Vite plugin approach (`@tailwindcss/vite`) - no separate config file needed
- React Compiler is enabled for automatic memoization optimization
- Entry point: `src/main.tsx` → `src/App.tsx`
- Global styles: `src/index.css`

## Game Requirements (To Be Implemented)

- Timer bar with countdown (failure on timeout)
- Click/tap detection on hidden characters
- Success animation ("O" mark) on correct finds
- Modal popup for personal info form after game completion
- Data submission to backend (format TBD with client)

## Rules

- AI, Human의 대화 언어는 한글로 할것
- 프로젝트의 언어 역시 한글로 작성한다.
