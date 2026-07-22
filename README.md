# Survey Engine

Multistep survey engine built with Next.js 16, Base UI, and React Hook Form. Users flow through a series of configurable steps — some conditional based on previous answers — and receive a personalized results page with actionable insights.

# Key features
 - Configurable step definitions with question titles and validation
 - Conditional steps that appear/hide based on user answers (e.g. city-specific or budget-specific follow-ups)
 - All form components built on @base-ui/react (Input, Select, Checkbox, CheckboxGroup, Progress, Accordion)
 - Form state persisted to localStorage across steps and page refreshes
 - Personalized result page with dynamic content generation based on survey answers
 - All user-facing text externalized to a central content file & question-specific content — no hardcoded strings in components

# Motivation

Proof of concept for NVM to explore a guided survey experience that adapts to user input. The goal is to validate the multi-step flow with conditional branching and personalized output before building it into a production application.

# Getting started
 - install dependencies
 - npm install

# Start dev server (runs on port 3000)
npm run dev

# Build for production
 - npm run build
 - npm start

Open http://localhost:3000 to start the survey.

Trigger conditional steps
Enter "Amsterdam", "Rotterdam", "Utrecht", or "Den Haag" as city → unlocks "Parkeren & omgeving"
Select budget €50.000+ → unlocks "Financiering"
