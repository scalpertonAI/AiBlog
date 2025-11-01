# AI Insider - Gen Z AI Blog

A modern, beautiful blog focused on AI content for Gen Z. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **5 High-Quality AI Articles** - In-depth, Gen Z-focused content about the latest AI trends
- **Responsive Design** - Beautiful on all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Dark theme with vibrant gradients and smooth animations
- **SEO Optimized** - Meta tags, semantic HTML, and fast performance
- **Social Sharing** - Share articles on Twitter, Facebook, LinkedIn, and WhatsApp
- **Newsletter Signup** - Collect email subscribers
- **Category System** - Organize content by topics
- **Reading Time Estimates** - Know how long each article takes to read
- **Related Articles** - Keep readers engaged with smart recommendations
- **About & Contact Pages** - Complete website experience
- **Fast Performance** - Static generation for lightning-fast load times

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd AiBlog
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
AiBlog/
├── app/
│   ├── article/[id]/    # Individual article pages
│   ├── about/           # About page
│   ├── contact/         # Contact page
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── components/
│   ├── ArticleCard.tsx  # Article preview card
│   ├── Footer.tsx       # Site footer
│   ├── Header.tsx       # Navigation header
│   ├── Newsletter.tsx   # Newsletter signup
│   └── ShareButtons.tsx # Social sharing
├── data/
│   └── articles.ts      # Article content and data
└── public/              # Static assets
```

## Featured Articles

1. **ChatGPT Just Got a Major Upgrade** - Latest ChatGPT features and updates
2. **I Used AI to Create My Entire Brand Identity in 2 Hours** - AI design tools review
3. **Why Gen Z is Building Different with AI** - Generational perspective on AI adoption
4. **I Tried Every AI Coding Assistant** - Comprehensive review of coding AI tools
5. **The Dark Side of AI Nobody Talks About** - Critical examination of AI ethics

## Customization

### Adding New Articles

Edit `data/articles.ts` and add a new article object:

```typescript
{
  id: '6',
  title: 'Your Article Title',
  excerpt: 'Brief description',
  content: 'Full article content in markdown',
  author: 'Author Name',
  date: 'Nov 1, 2024',
  readTime: '5 min read',
  category: 'AI Tools',
  image: 'https://images.unsplash.com/...',
  tags: ['tag1', 'tag2']
}
```

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
colors: {
  primary: '#8B5CF6',    // Purple
  secondary: '#EC4899',  // Pink
  accent: '#06B6D4',     // Cyan
}
```

### Updating Social Links

Edit `components/Footer.tsx` to update social media links.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy automatically

### Other Platforms

Build the static site:
```bash
npm run build
```

The output will be in the `.next` directory.

## Features Roadmap

- [ ] Dark/Light mode toggle
- [ ] Search functionality
- [ ] Comments section
- [ ] Author profiles
- [ ] Article series
- [ ] Reading progress bar
- [ ] Save/bookmark articles
- [ ] RSS feed

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## License

MIT License - feel free to use this project for your own blog!

## Credits

- Images from [Unsplash](https://unsplash.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Font from [Google Fonts](https://fonts.google.com)

---

Built with ❤️ for Gen Z by Gen Z
