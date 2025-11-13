# 🎮 Pokédex

A modern, responsive Pokédex application built with Next.js that allows you to discover and explore Pokemon with beautiful UI and smooth animations.

## 🌐 Live Demo

Experience the application live without installing anything:

🔗 **[Try the Live Demo →](https://pokedex-task-lac.vercel.app/)**

_This is a fully functional live deployment of the application._

---

## ✨ Features

- 🔍 **Browse Pokemon** - View a comprehensive list of Pokemon with pagination
- ♾️ **Infinite Scroll** - Alternative view mode with infinite scrolling
- 📱 **Responsive Design** - Fully responsive layout that works on all devices
- 🌙 **Dark Mode** - Beautiful dark mode support with system preference detection
- 🎨 **Modern UI** - Clean, polished interface with smooth animations
- ⚡ **Fast Performance** - Optimized with Next.js App Router and React Query
- 🔄 **Real-time Updates** - Smooth transitions and loading states
- 📊 **Detailed Stats** - View comprehensive Pokemon details including:
  - Base stats with progress bars
  - Abilities (including hidden abilities)
  - Type information
  - Height and weight
  - Base experience
- 🎯 **Scroll to Top** - Convenient scroll-to-top button with smooth animations
- 🎭 **Theme Switcher** - Easy theme switching between light, dark, and system

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **State Management**: TanStack Query (React Query)
- **Icons**: Lucide React
- **Theme**: next-themes
- **Animations**: Custom CSS animations

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd pokemon
```

2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:

```env
API=https://pokeapi.co/api/v2
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
pokemon/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (homepage)/         # Homepage routes
│   │   │   ├── (controls)/    # Paginated view
│   │   │   └── scroll/        # Infinite scroll view
│   │   └── pokemon/[id]/      # Pokemon detail pages
│   ├── components/
│   │   ├── features/          # Feature components
│   │   ├── layout/            # Layout components
│   │   ├── shared/            # Shared components
│   │   ├── skeletons/         # Loading skeletons
│   │   └── ui/                # UI primitives
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utilities and services
│   │   ├── constants/         # App constants
│   │   ├── services/          # API services
│   │   ├── types/             # TypeScript types
│   │   └── utils/             # Helper functions
│   └── providers/             # React providers
└── public/                     # Static assets
```

## 🎨 Features in Detail

### View Modes

- **Pagination Mode**: Browse Pokemon with traditional pagination controls
- **Infinite Scroll Mode**: Continuously load Pokemon as you scroll

### Pokemon Details

Each Pokemon detail page includes:

- High-quality official artwork
- Type badges with color coding
- Base statistics with visual progress bars
- Abilities list (including hidden abilities)
- Physical characteristics (height & weight)
- Base experience points

### User Experience

- Smooth page transitions
- Loading skeletons for better perceived performance
- Error boundaries with retry functionality
- 404 page for invalid routes
- Scroll-to-top button for easy navigation
- Theme persistence across sessions

## 🚢 Deploy Your Own Instance

If you want to deploy your own instance of this application, follow these steps:

### Deploy on Vercel

The easiest way to deploy this Next.js app is using [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import your repository on Vercel
3. Add your environment variables
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Other Platforms

This Next.js app can be deployed on any platform that supports Node.js:

- Netlify
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## 📝 API

This project uses the [PokéAPI](https://pokeapi.co/) - a free, open-source RESTful API for Pokemon data.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [PokéAPI](https://pokeapi.co/) for providing the Pokemon data
- [Next.js](https://nextjs.org/) team for the amazing framework
- [Vercel](https://vercel.com/) for hosting and deployment
- All the open-source contributors whose packages made this possible

---

Made with ❤️ using Next.js and TypeScript
