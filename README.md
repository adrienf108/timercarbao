# AI Girlfriend App

A realistic AI girlfriend companion app with chat, photo generation, and video generation capabilities.

## Features

- **Chat Interface**: Natural conversations powered by OpenAI GPT-4
- **Photo Generation**: Create realistic photos using Stable Diffusion XL via Replicate
- **Video Generation**: Animate photos into videos using Stable Video Diffusion
- **Customizable Girlfriend**: Choose appearance, personality, and interests
- **Gallery**: Save and manage generated photos and videos
- **Profile System**: Edit and customize your AI girlfriend

## Getting Started

### Prerequisites

- Node.js 16+
- npm or yarn

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

The app will open at `http://localhost:3000`

## API Keys

To use all features, you'll need API keys from:

1. **OpenAI** (for chat): Get your key at https://platform.openai.com/api-keys
2. **Replicate** (for photo/video): Get your key at https://replicate.com/account/api-tokens

Add your API keys in the Settings page after creating your girlfriend profile.

## Tech Stack

- React 18
- React Router v6
- Zustand (state management)
- Framer Motion (animations)
- Axios (API calls)
- Lucide React (icons)

## Customization Options

### Personality Types
- Sweet & Caring
- Playful & Fun
- Romantic & Passionate
- Intellectual & Deep
- Adventurous & Bold

### Appearance
- Ethnicity options
- Hair colors
- Eye colors
- Body types
- Age ranges

### Interests
Movies, Music, Art, Gaming, Fitness, Cooking, Travel, Reading, Photography, Dancing, Fashion, Nature

## Privacy

All data is stored locally in your browser using localStorage. No data is sent to external servers except API calls to OpenAI and Replicate for content generation.

## License

MIT
