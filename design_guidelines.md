# Design Guidelines: AI Fake News Detection Platform

## Design Approach
**System-Based Approach** using modern Material Design principles adapted for data-driven applications, emphasizing clarity, trust, and scientific credibility. Drawing inspiration from platforms like Google AI, Hugging Face, and data science tools that balance technical sophistication with user accessibility.

## Core Design Principles
- **Credibility First**: Professional aesthetic that instills confidence in the AI predictions
- **Clarity Over Decoration**: Every element serves the user's goal of understanding news authenticity
- **Scientific Transparency**: Openly display model performance metrics and confidence scores
- **Immediate Value**: Users should understand the tool's purpose within 2 seconds

---

## Layout System

### Spacing Primitives
Use Tailwind units: **2, 4, 6, 8, 12, 16, 20, 24** for consistent rhythm
- Micro spacing (2, 4): Button padding, icon gaps
- Component spacing (6, 8, 12): Card padding, form fields
- Section spacing (16, 20, 24): Between major sections

### Grid Structure
- Container: `max-w-7xl mx-auto px-6`
- Main content area: `max-w-4xl` for optimal reading and input
- Metrics display: 3-column grid on desktop, stack on mobile

---

## Typography Hierarchy

### Font Selection
- **Primary**: Inter or DM Sans (Google Fonts) - modern, highly legible
- **Monospace**: JetBrains Mono or Fira Code for confidence scores and metrics

### Scale
- **Hero Heading**: text-5xl md:text-6xl, font-bold, tracking-tight
- **Section Headings**: text-3xl md:text-4xl, font-bold
- **Subsection Headings**: text-xl md:text-2xl, font-semibold
- **Body Text**: text-base md:text-lg, leading-relaxed
- **Metrics/Numbers**: text-2xl md:text-3xl, font-mono, font-bold
- **Labels**: text-sm, font-medium, uppercase tracking-wide

---

## Page Structure

### Hero Section (80vh minimum)
**Layout**: Full-width with centered content overlay
- Large, bold headline establishing the tool's purpose
- Subheadline explaining AI-powered detection
- Trust indicators: "Trained on 44,000+ articles" badge
- Immediate CTA: "Analyze News Article" button leading to detector
- **Background**: Abstract tech/AI visualization or subtle gradient mesh (blues, purples suggesting technology and trust)

### Model Performance Section
**Layout**: 3-column grid displaying key metrics
- Cards showing: Accuracy %, Precision %, Recall %
- Each metric card includes: large number, label, brief explanation
- Icon representing each metric (checkmark, target, graph)
- Subtle border, minimal shadow for depth

### News Detector Section (Core Feature)
**Layout**: Single-column focused layout, max-w-3xl centered
- Large textarea for news input (min-height: 300px)
- Character counter and sample news link
- Prominent "Analyze Article" button
- Loading state with animated spinner and progress indicator
- Results card appearing below with smooth transition:
  - Large verdict badge (FAKE or REAL)
  - Confidence percentage in large monospace font
  - Confidence bar visualization
  - Brief explanation of result
  - Option to analyze another article

### How It Works Section
**Layout**: 2-column alternating layout (image/diagram left, text right, then switch)
- Step 1: Data Collection - visualization of datasets
- Step 2: AI Training - neural network diagram
- Step 3: Text Analysis - feature extraction visualization
- Step 4: Prediction - confidence meter visual

### Trust & Transparency Section
**Layout**: Single column with supporting statistics grid
- Dataset information (44,910 total articles)
- Model details and methodology
- Limitations disclaimer (honest about what it can/cannot do)
- Last updated date and version number

### Footer
**Layout**: 3-column on desktop
- About the project
- Technical details link
- GitHub repository link
- Contact information
- Disclaimer about educational purpose

---

## Component Library

### Primary Input (Textarea)
- Rounded corners (rounded-lg)
- Thick border (2px) with focus state
- Generous padding (p-4)
- Placeholder text guiding input
- Monospace font for user input

### Prediction Result Card
- Conditional styling based on result:
  - **FAKE**: Red accent (border-l-4 with red-600)
  - **REAL**: Green accent (border-l-4 with green-600)
- White background with shadow-xl
- Rounded-xl borders
- Padding: p-8
- Verdict badge with icon (X for fake, checkmark for real)

### Confidence Meter
- Horizontal progress bar
- Gradient fill indicating confidence level
- Percentage label positioned on right
- Background track showing full scale

### Metric Cards
- White background, rounded-lg
- Subtle shadow (shadow-md)
- Padding: p-6
- Icon at top (48px size)
- Large metric number (text-4xl)
- Label below (text-sm, muted)
- Brief tooltip on hover

### CTA Buttons
- Primary: Large, rounded-lg, px-8 py-4
- Text: font-semibold, text-lg
- Focus ring for accessibility
- Disabled state for loading

### Trust Badges
- Small pills with icon + text
- Semi-transparent background
- Positioned near hero CTA
- Examples: "44K+ articles trained", "90%+ accuracy"

---

## Visual Feedback States

### Loading State
- Animated spinner (rotating circle)
- "Analyzing..." text with typing animation dots
- Disable input during analysis
- Subtle pulse on analyze button

### Success State (Real News)
- Smooth slide-in animation for result card
- Green checkmark icon with bounce
- Confidence bar fills from left to right

### Warning State (Fake News)
- Same slide-in animation
- Red X icon with shake micro-animation
- Confidence bar in warning gradient

### Empty State
- Placeholder illustration in detector section
- "Paste a news article to begin" message
- Sample article link to test with

---

## Images

### Hero Background
Large, full-width abstract visualization suggesting AI/technology:
- Description: Subtle particle network or neural network nodes, suggesting AI intelligence and data analysis
- Treatment: Semi-transparent overlay allowing text readability
- Placement: Full-width hero section background
- Alternative: Gradient mesh with tech-inspired blue/purple tones

### How It Works Diagrams
- Step visualizations showing data flow
- Simple line art style, 2-3 colors maximum
- Placed alongside explanatory text
- Size: 400-500px width on desktop

### Empty State Illustration
- Neutral illustration of document with magnifying glass
- Placement: Center of detector section before first analysis
- Style: Line art, minimal, professional

---

## Accessibility Considerations
- ARIA labels on all interactive elements
- Keyboard navigation for entire flow
- High contrast text (WCAG AA minimum)
- Focus indicators on all inputs and buttons
- Screen reader announcements for prediction results
- Error messages with clear guidance

---

## Responsive Behavior
- **Mobile (< 768px)**: Single column, stacked sections, full-width inputs
- **Tablet (768-1024px)**: 2-column grids collapse to single, maintain readability
- **Desktop (> 1024px)**: Full 3-column grids, max-width containers, generous whitespace

---

## Animation Guidelines
- **Sparingly used**: Only for feedback and transitions
- **Fast duration**: 200-300ms for micro-interactions
- **Purpose-driven**: Loading states, result reveals, state changes
- Avoid: Continuous animations, distracting movements, auto-playing effects