# 🏛️ Greek Rush

A modern web application for tracking and ranking Greek life organizations at the University of Delaware. Built with React, TypeScript, and a beautiful Greek mythology-inspired design.

![Greek Rush Banner](https://img.shields.io/badge/Greek-Rush-purple?style=for-the-badge&logo=react)

## ✨ Features

### 📖 Chapter Explorer
- Browse Greek organizations by council (Panhellenic, IFC, Multicultural, NPHC, Professional)
- View detailed chapter information including:
  - History and founding dates
  - Chapter size and PC (Pledge Class) size
  - Alumni network statistics
  - Philanthropy focus and earnings
  - Recent activity and functions
  - Social media links

### 📰 News Feed
- Stay updated with trending Greek life news
- Filter by category (chapter, philanthropy, event, announcement)
- View trending vs. all news
- Push notification support (coming soon)

### 👤 Account Management
- Track personal Greek life engagement
- Weekly chapter voting system
- Event attendance tracking with fun ratings
- Rush planning tools with chapter discovery
- Personal engagement statistics

### 🏆 Rankings System
- Real-time chapter rankings by council
- Momentum indicators (up/down/steady)
- Detailed performance metrics:
  - Functions and events
  - Philanthropy contributions
  - Chapter and PC size
  - Community engagement
- Visual rank badges (Gold, Silver, Bronze)

### 📊 Trends & Analytics
- Interactive charts and visualizations
- Historical ranking trends (5-week view)
- Multi-metric comparisons:
  - Functions analysis (day/night events)
  - Philanthropy earnings
  - Chapter size metrics
- Radar charts for comprehensive comparisons
- Council-wide statistics and insights

## 🎨 Design Theme

Greek Rush features a beautiful Greek mythology-inspired design with:
- **Athena** (Wisdom) - Chapter exploration
- **Pheme** (Fame) - News feed
- **Apollo** (Light & Truth) - Account management
- **Zeus** (King of Gods) - Rankings
- **Hermes** (Messenger) - Trends and analytics

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rishisallin/Greek-Rank.git
   cd Greek-Rank
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:3000` to view the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom Greek-inspired theme
- **Routing**: React Router v6
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Fonts**: 
  - Cinzel (headings) - Classic Greek-inspired serif
  - Inter (body) - Modern sans-serif

## 📁 Project Structure

```
greek-rush/
├── src/
│   ├── components/
│   │   └── Navigation.tsx       # Main navigation with Greek god symbols
│   ├── pages/
│   │   ├── Chapter.tsx          # Chapter exploration page
│   │   ├── News.tsx             # News feed page
│   │   ├── Account.tsx          # User account & engagement
│   │   ├── Rank.tsx             # Rankings page
│   │   └── Trends.tsx           # Analytics & trends
│   ├── data/
│   │   └── mockData.ts          # Mock chapter and news data
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # Entry point
│   └── index.css                # Global styles
├── public/                      # Static assets
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── vite.config.ts              # Vite config
└── tailwind.config.js          # Tailwind config
```

## 🎯 Future Features

- [ ] **UDANCE Integration** - Connect with UDANCE event tracking
- [ ] **Betting System** - Friendly competition and predictions
- [ ] **Push Notifications** - Real-time alerts for news
- [ ] **User Authentication** - Secure login and profiles
- [ ] **Backend API** - Connect to real data sources
- [ ] **Mobile App** - iOS and Android versions
- [ ] **Live Event Updates** - Real-time function tracking
- [ ] **Enhanced Analytics** - More detailed trend analysis
- [ ] **Social Features** - Comments, likes, and sharing
- [ ] **Admin Dashboard** - Chapter management tools

## 🎨 Customization

### Colors

The app uses a custom color palette defined in `tailwind.config.js`:
- **Primary**: Purple gradient (`#9333ea` to `#7e22ce`)
- **Gold**: Gold accents (`#f59e0b` to `#d97706`)
- **Gradients**: Purple-to-blue for interactive elements

### Adding New Councils

Edit `src/data/mockData.ts` to add new councils:
```typescript
export const councils: Council[] = [
  'Panhellenic',
  'IFC',
  'Multicultural',
  'NPHC',
  'Professional',
  'YourNewCouncil' // Add here
]
```

### Adding Chapters

Add new chapters to the `chapters` array in `src/data/mockData.ts`:
```typescript
{
  id: 'chapter-id',
  name: 'Chapter Name',
  council: 'CouncilName',
  school: 'University of Delaware',
  // ... other properties
}
```

## 📱 Responsive Design

Greek Rush is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1280px+)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- **Rishi Sallin** - Initial work - [rishisallin](https://github.com/rishisallin)

## 🙏 Acknowledgments

- Greek mythology for design inspiration
- University of Delaware Greek life community
- All the amazing Greek organizations and their members

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

**Made with ❤️ for the University of Delaware Greek Community** 🏛️

*Powered by the Gods* ⚡

