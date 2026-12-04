# Ambient Sound Mixer 🎵

Create your perfect atmosphere with this beautiful and intuitive ambient sound mixer. Mix and match nature and ambient sounds to enhance focus, relaxation, or sleep.

**🔗 Live demo:** https://celicmilos.github.io/Ambient-Sounds-App/

![Ambient Sound Mixer Screenshot](screen.png)

## ✨ Features

### 🎛️ Sound Mixing
- **8 Ambient Sounds** - Rain, ocean waves, forest, fireplace, thunder, wind, coffee shop and night ambience
- **Individual Volume Controls** - Fine-tune each sound independently with smooth volume sliders
- **Master Volume Control** - Adjust overall mix volume instantly
- **Play/Pause Individual Sounds** - Toggle sounds on/off while maintaining volume settings
- **Play/Pause All** - Pause the whole mix and resume exactly the sounds that were playing
- **Visual Feedback** - Animated sound cards with hover effects and play state indicators

### 🎨 Presets & Customization
- **Built-in Presets** - Quick access to pre-made mixes:
  - 🧠 **Focus** - Optimized for concentration and productivity
  - 🧘 **Relax** - Perfect for meditation and unwinding
  - 😴 **Sleep** - Gentle sounds to help you fall asleep
- **Save Custom Presets** - Create and save your own perfect sound combinations
- **Persistent Storage** - Your custom presets are saved locally and available on return visits
- **Delete Custom Presets** - Remove unwanted saved presets with a simple click

### ⏱️ Timer Features
- **Sleep Timer** - Set automatic stop timers (5, 15, 30, or 60 minutes)
- **Visual Countdown** - See remaining time at a glance
- **Auto-Stop** - All sounds fade out smoothly over 10 seconds when the timer expires (any interaction during the fade cancels it)

### 🎨 User Interface
- **Dark/Light Theme Toggle** - Switch between beautiful dark and light color schemes
- **Responsive Design** - Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations** - Polished transitions and hover effects
- **Gradient Backgrounds** - Dynamic color gradients that adapt to theme
- **Backdrop Blur Effects** - Modern glassmorphism design elements

### 🔧 Technical Features
- **No Build Step** - Plain HTML, CSS and JavaScript served by any static file server
- **Offline Support** - Tailwind CSS and Font Awesome are bundled locally in `vendor/`, so no internet connection is needed
- **LocalStorage Integration** - Saves your preferences and custom presets
- **Modular Architecture** - Clean, maintainable code structure
- **ES6 Modules** - Modern JavaScript with proper separation of concerns

## 🚀 Getting Started

> **Note:** The app uses ES modules, which browsers refuse to load from a
> `file://` address. Opening `index.html` by double-clicking will show an empty
> page — always run it through a local web server (no internet required).

### Quick Start
1. Clone or download this repository
2. Start a local server in the project folder:
   ```bash
   npx serve
   # or
   python -m http.server 8000
   ```
3. Open the printed address (e.g. `http://localhost:8000`) in your browser
4. Start mixing your perfect ambient soundscape!

### Local Development
```bash
# Clone the repository
git clone https://github.com/CelicMilos/Ambient-Sounds-App.git

# Navigate to project directory
cd Ambient-Sounds-App

# Serve the files (VS Code's "Live Server" extension also works)
python -m http.server 8000
```

## 📁 Project Structure

```
ambient-sound-mixer/
├── index.html              # Main HTML file
├── css/
│   └── styles.css          # Custom styles, light theme and animations
├── js/
│   ├── app.js              # Main application logic
│   ├── soundData.js        # Sound definitions and default presets
│   ├── soundManager.js     # Audio playback, volume and fade-out
│   ├── presetManager.js    # Custom preset save/load/delete (localStorage)
│   ├── timer.js            # Sleep timer countdown
│   └── ui.js               # UI rendering and updates
├── audio/                  # Sound files (see audio/README.md)
│   ├── rain.mp3
│   ├── ocean.mp3
│   ├── birds.mp3           # used by the "Forest" sound
│   ├── fireplace.mp3
│   ├── thunder.mp3
│   ├── wind.mp3
│   ├── cafe.mp3
│   └── night.mp3
├── vendor/                 # Local copies of third-party libraries (offline use)
│   ├── tailwind/           # Tailwind CSS (Play CDN script)
│   └── fontawesome/        # Font Awesome 6.5.1 (CSS + webfonts)
└── screen.png              # Application screenshot

```

## 🎵 Available Sounds

- 🌧️ **Rain** - Gentle rainfall
- 🌊 **Ocean Waves** - Calming ocean waves
- 🌲 **Forest** - Birds and wind in trees
- 🔥 **Fireplace** - Crackling fire
- ⚡ **Thunder** - Distant thunder
- 💨 **Wind** - Gentle breeze
- ☕ **Coffee Shop** - Ambient cafe sounds
- 🌙 **Night** - Crickets and night sounds

## 💡 Usage Tips

### Creating the Perfect Mix
1. Start with a base sound (rain, ocean, or wind)
2. Layer in complementary sounds at lower volumes
3. Adjust master volume to comfortable level
4. Save your mix as a custom preset for quick access

### Recommended Combinations
- **Deep Focus**: Rain (50%) + Coffee shop (30%) + Wind (20%)
- **Meditation**: Ocean waves (60%) + Wind (20%) + Forest (20%)
- **Cozy Evening**: Fireplace (70%) + Rain (30%)
- **Stormy Night**: Rain (50%) + Thunder (30%) + Night (20%)

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first styling (bundled locally)
- **JavaScript (ES6+)** - Modern JavaScript with modules
- **Font Awesome** - Icon library (bundled locally)
- **HTML5 Audio** - Audio playback, looping and volume control
- **LocalStorage API** - Persistent data storage

## 📝 Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Opera 76+

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

### Ideas for Contribution
- Add more ambient sounds
- Create additional preset collections
- Implement keyboard shortcuts
- Add sound visualization
- Create a PWA version
- Add cross-device sync

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Sound files sourced from royalty-free libraries
- Icons provided by Font Awesome
- Tailwind CSS for the beautiful styling system

## 📧 Contact

For questions, suggestions, or issues, please open an issue on GitHub or contact the maintainer.

---

**Enjoy creating your perfect ambient atmosphere! 🎧**