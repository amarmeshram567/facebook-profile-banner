# Facebook Profile Banner

A modern, interactive Facebook-style profile banner built with HTML, JavaScript, and Tailwind CSS. Features beautiful hover effects, animations, and responsive design.

## 🚀 Features

### ✨ Visual Effects
- **Hover Animations**: Smooth scale, translate, and color transitions
- **Parallax Banner**: Dynamic background image movement on scroll
- **Gradient Overlays**: Beautiful color transitions and overlays
- **Profile Picture Glow**: Animated glow effect on profile picture hover
- **Shimmer Loading**: Elegant loading animations

### 🎯 Interactive Elements
- **Add Friend Button**: Changes state with animation when clicked
- **Message Button**: Shows notification when clicked
- **Edit Cover Photo**: Click to upload new cover image
- **Profile Picture Upload**: Click profile picture to change it
- **Theme Toggle**: Switch between light and dark modes
- **Tooltips**: Hover over elements for helpful information

### 📱 Responsive Design
- Mobile-first approach
- Adaptive layout for all screen sizes
- Touch-friendly interactions
- Optimized for different devices

### ♿ Accessibility
- Keyboard navigation support
- Screen reader friendly
- High contrast mode support
- Reduced motion preferences respected
- Focus indicators for better navigation

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **Tailwind CSS**: Utility-first CSS framework
- **JavaScript (ES6+)**: Interactive functionality
- **Font Awesome**: Icon library
- **Unsplash**: High-quality placeholder images

## 📁 Project Structure

```
facebook-profile-banner/
├── index.html          # Main HTML file
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required (all loaded via CDN)

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The banner is ready to use

### Local Development
If you want to run it locally with a server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🎨 Customization

### Changing Colors
The project uses Tailwind CSS classes for styling. You can easily modify colors by changing the class names:

```html
<!-- Change button color from blue to green -->
<button class="bg-green-600 hover:bg-green-700">Button</button>
```

### Updating Images
Replace the placeholder images with your own:

```html
<!-- Update profile picture -->
<img src="your-profile-image.jpg" alt="Your Name" />

<!-- Update banner image -->
<div style="background-image: url('your-banner-image.jpg');"></div>
```

### Modifying Content
Edit the text content in `index.html`:

```html
<h1>Your Name</h1>
<p>Your Job Title</p>
<p>Your bio description...</p>
```

## 🎭 Available Hover Effects

### Button Hover Effects
- Scale transform on hover
- Color transitions
- Shadow effects
- Shimmer animation

### Profile Picture Effects
- Scale transform
- Glow effect with gradient
- Camera icon overlay
- Smooth transitions

### Banner Effects
- Image scale on hover
- Overlay opacity changes
- Text slide animations
- Parallax scrolling

### Card Hover Effects
- Lift animation (translateY)
- Shadow enhancement
- Background color changes
- Smooth transitions

## 🔧 JavaScript Functions

### Core Functions
- `initializeAnimations()`: Sets up scroll-triggered animations
- `initializeCounters()`: Animated number counters
- `initializeInteractiveElements()`: Button click handlers
- `initializeTooltips()`: Tooltip system
- `initializeImageUpload()`: Image upload functionality
- `initializeThemeToggle()`: Dark/light mode toggle

### Utility Functions
- `showNotification(message, type)`: Display notifications
- `updateCoverImage(imageUrl)`: Update banner image
- `updateProfileImage(imageUrl)`: Update profile picture
- `toggleTheme()`: Switch between themes

## 🎨 CSS Classes

### Animation Classes
- `.animate-on-scroll`: Fade-in animation on scroll
- `.hover-lift`: Lift effect on hover
- `.profile-picture-glow`: Glow effect for profile picture
- `.shimmer`: Loading animation

### Custom Components
- `.btn-primary`: Gradient button with shimmer
- `.tooltip`: Tooltip styling
- `.notification-badge`: Notification indicator
- `.skeleton`: Loading skeleton

## 📱 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Font Awesome](https://fontawesome.com/) for the beautiful icons
- [Unsplash](https://unsplash.com/) for the placeholder images
- [Google Fonts](https://fonts.google.com/) for typography

## 📞 Support

If you have any questions or need help with customization, feel free to:

1. Open an issue on GitHub
2. Check the documentation
3. Review the code comments for guidance

## 🎯 Future Enhancements

- [ ] Add more animation options
- [ ] Implement drag-and-drop image upload
- [ ] Add social media integration
- [ ] Create more theme variations
- [ ] Add profile editing modal
- [ ] Implement data persistence
- [ ] Add more interactive elements

---

**Enjoy your beautiful Facebook-style profile banner! 🎉**
