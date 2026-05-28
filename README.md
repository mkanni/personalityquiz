# Fruit Personality Quiz

A modern, interactive Angular web application that determines your fruit personality based on quiz answers.

## Features

- **15 Personality Questions**: Scientifically designed quiz to determine your fruit personality
- **Four Fruit Personalities**: Apple (Leader), Banana (Social), Grapes (Creative), Orange (Adventurous)
- **Modern UI/UX**: Colorful, animated, and responsive design
- **Standalone Components**: Pure Angular 18+ standalone components
- **State Management**: Angular Signals for reactive state
- **Smooth Animations**: Beautiful transitions and effects throughout
- **Mobile Responsive**: Fully responsive design for all devices
- **No Backend**: Pure frontend application with local JSON data

## Tech Stack

- Angular 18+
- TypeScript 5.4+
- Tailwind CSS 3.4+
- RxJS
- HTML5

## Project Structure

```
src/
├── app/
│   ├── pages/
│   │   ├── home/              # Home/landing page
│   │   ├── quiz/              # Quiz page
│   │   └── result/            # Result page
│   ├── components/
│   │   ├── navbar/            # Navigation bar
│   │   ├── question-card/     # Question display component
│   │   ├── progress-bar/      # Progress indicator
│   │   └── result-card/       # Result display component
│   ├── services/
│   │   └── quiz.service.ts    # Quiz logic and state management
│   ├── models/
│   │   └── question.model.ts  # TypeScript interfaces
│   ├── app.component.ts       # Root component
│   ├── app.routes.ts          # Route configuration
│   └── main.ts                # Application bootstrap
├── assets/
│   └── questions.json         # Quiz questions data
├── styles.css                 # Global styles
├── index.html                 # HTML entry point
├── favicon.ico                # Favicon

Configuration Files:
├── angular.json               # Angular CLI configuration
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
└── package.json              # Dependencies
```

## Installation & Setup

### Prerequisites

- Node.js 18+ (LTS recommended)
- npm 9+ or yarn

### Step 1: Navigate to Project

```bash
cd personalityquiz
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- Angular 18 and related packages
- Tailwind CSS
- TypeScript
- All other required dependencies

### Step 3: Run Development Server

```bash
npm start
```

or

```bash
ng serve --open
```

The application will automatically open at `http://localhost:4200`

### Step 4: Build for Production

```bash
npm run build:prod
```

Output will be in the `dist/` folder.

## How to Use

1. **Home Page**: Click "Start Quiz Now" to begin
2. **Quiz Page**: 
   - Read each question carefully
   - Select one of four options
   - Click "Next" to move to the next question
   - Click "Previous" to review previous answers
3. **Result Page**:
   - View your fruit personality
   - See your score breakdown
   - Click "Take Quiz Again" to restart
   - Click "Share Result" to copy result to clipboard

## Quiz Logic

Each answer contributes one point to a specific fruit:
- **Apple**: Leadership, organization, practicality
- **Banana**: Humor, friendliness, social nature
- **Grapes**: Creativity, emotion, thoughtfulness
- **Orange**: Adventure, energy, boldness

Your result is determined by which fruit has the highest total score.

## Fruit Personalities

### 🍎 Apple - The Leader
- **Traits**: Confident, Organized, Practical, Reliable
- **Strengths**: Leadership, Decisiveness, Organization, Reliability
- **Areas to Develop**: Control issues, Perfectionism, Over-criticism

### 🍌 Banana - The Social Butterfly
- **Traits**: Funny, Friendly, Relaxed, Optimistic
- **Strengths**: Humor, Friendliness, Social skills, Adaptability
- **Areas to Develop**: Lack of focus, Avoids seriousness, Difficulty with structure

### 🍇 Grapes - The Thoughtful Creator
- **Traits**: Creative, Emotional, Thoughtful, Artistic
- **Strengths**: Creativity, Emotional intelligence, Empathy, Artistic ability
- **Areas to Develop**: Oversensitivity, Impracticality, Overthinking

### 🍊 Orange - The Adventurer
- **Traits**: Adventurous, Energetic, Bold, Curious
- **Strengths**: Courage, Energy, Resilience, Optimism
- **Areas to Develop**: Impulsiveness, Lack of focus, Risk-taking without planning

## Customization

### Add More Questions

Edit `src/assets/questions.json` and add new question objects following this format:

```json
{
  "id": 16,
  "question": "Your question here?",
  "options": [
    { "text": "Option 1", "fruit": "apple" },
    { "text": "Option 2", "fruit": "banana" },
    { "text": "Option 3", "fruit": "grapes" },
    { "text": "Option 4", "fruit": "orange" }
  ]
}
```

### Modify Colors

Edit `tailwind.config.ts` to customize color schemes or edit individual components' classes.

### Update Personality Details

Edit `src/app/services/quiz.service.ts` in the `fruitPersonalities` object to modify descriptions, strengths, weaknesses, and quotes.

## Available Scripts

```bash
# Development server
npm start

# Production build
npm run build:prod

# Watch mode for development
npm run watch

# Run tests (when configured)
npm test

# Lint code (when configured)
npm lint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Fast initial load (~2-3 seconds on average connection)
- No external API calls
- Local data storage
- Optimized animations
- Production bundle size: ~200-250KB (gzipped)

## Features Explained

### Standalone Components
All components are standalone, meaning they manage their own dependencies without requiring NgModule.

### Angular Signals
Uses Angular's new Signals API for reactive state management without subscribing to observables.

### Tailwind CSS
Utility-first CSS framework for rapid UI development with consistent styling.

### RxJS Integration
Uses observables for loading questions and managing asynchronous data flow.

### Animations
Smooth transitions using Angular's animation API with keyframe animations.

## Troubleshooting

### Port 4200 already in use
```bash
ng serve --port 4300
```

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind styles not applied
Ensure `src/styles.css` is imported in `index.html` and PostCSS is configured.

## Future Enhancements

- Save user results to localStorage
- Leaderboard feature
- Social media sharing
- Export results as PDF
- Dark mode theme
- Internationalization (i18n)
- Advanced analytics
- More quiz questions/variations
- User accounts and profile tracking

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please check the Angular documentation or create an issue in the project repository.

---

**Enjoy discovering your fruit personality! 🍎🍌🍇🍊**
