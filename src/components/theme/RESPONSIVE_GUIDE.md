# 📱 Responsiveness Guide

## Overview

This project implements a robust responsiveness system based on **CSS Variables** and **clamp()** to ensure a consistent experience on every device.

## 🎯 Breakpoints

```css
--breakpoint-xs: 400px   /* Small mobile */
--breakpoint-sm: 600px   /* Mobile */
--breakpoint-md: 768px   /* Tablet */
--breakpoint-lg: 900px   /* Small desktop */
--breakpoint-xl: 1200px  /* Desktop */
```

## 📏 Spacing System

### CSS Variables
```css
--spacing-xs: clamp(0.25rem, 1vw, 0.5rem)    /* 4px - 8px */
--spacing-sm: clamp(0.5rem, 2vw, 1rem)       /* 8px - 16px */
--spacing-md: clamp(1rem, 3vw, 1.5rem)       /* 16px - 24px */
--spacing-lg: clamp(1.5rem, 4vw, 2rem)       /* 24px - 32px */
--spacing-xl: clamp(2rem, 5vw, 3rem)         /* 32px - 48px */
--spacing-2xl: clamp(3rem, 6vw, 4rem)        /* 48px - 64px */
```

### Usage
```css
.my-component {
  padding: var(--spacing-md)
  margin: var(--spacing-lg)
  gap: var(--spacing-sm)
}
```

## 🔤 Responsive Typography

### CSS Variables
```css
--font-size-xs: clamp(0.75rem, 2vw, 0.875rem)    /* 12px - 14px */
--font-size-sm: clamp(0.875rem, 2.5vw, 1rem)     /* 14px - 16px */
--font-size-base: clamp(1rem, 3vw, 1.125rem)     /* 16px - 18px */
--font-size-lg: clamp(1.125rem, 3.5vw, 1.25rem)  /* 18px - 20px */
--font-size-xl: clamp(1.25rem, 4vw, 1.5rem)      /* 20px - 24px */
--font-size-2xl: clamp(1.5rem, 5vw, 2rem)        /* 24px - 32px */
--font-size-3xl: clamp(2rem, 6vw, 2.5rem)        /* 32px - 40px */
--font-size-4xl: clamp(2.5rem, 7vw, 3rem)        /* 40px - 48px */
--font-size-5xl: clamp(3rem, 8vw, 4rem)          /* 48px - 64px */
```

### Usage
```css
.title {
  font-size: var(--font-size-3xl)
}

.subtitle {
  font-size: var(--font-size-lg)
}

.body-text {
  font-size: var(--font-size-base)
}
```

## 📐 Responsive Container

### CSS Variables
```css
--container-padding: clamp(1rem, 4vw, 2rem)
--container-max-width: min(1200px, 95vw)
```

### Usage
```css
.container {
  max-width: var(--container-max-width)
  padding: 0 var(--container-padding)
  margin: 0 auto
}
```

## 🎨 Utility Classes

### Container
```css
.container-responsive {
  max-width: var(--container-max-width)
  padding: 0 var(--container-padding)
  margin: 0 auto
}
```

### Grid
```css
.grid-responsive {
  display: grid
  grid-template-columns: repeat(auto-fit, minmax(clamp(250px, 300px, 350px), 1fr))
  gap: var(--spacing-md)
}
```

### Flex
```css
.flex-responsive {
  display: flex
  gap: var(--spacing-sm)
  flex-wrap: wrap
}
```

### Text
```css
.text-responsive { font-size: var(--font-size-base) }
.text-responsive-sm { font-size: var(--font-size-sm) }
.text-responsive-lg { font-size: var(--font-size-lg) }
.text-responsive-xl { font-size: var(--font-size-xl) }
```

### Spacing
```css
.spacing-responsive { padding: var(--spacing-md) margin: var(--spacing-md) }
.spacing-responsive-sm { padding: var(--spacing-sm) margin: var(--spacing-sm) }
.spacing-responsive-lg { padding: var(--spacing-lg) margin: var(--spacing-lg) }
```

## 📱 Media Queries

### Recommended Structure
```css
/* Desktop First */
.my-component {
  /* Desktop styles */
}

@media (max-width: 900px) {
  .my-component {
    /* Tablet styles */
  }
}

@media (max-width: 600px) {
  .my-component {
    /* Mobile styles */
  }
}

@media (max-width: 400px) {
  .my-component {
    /* Small mobile styles */
  }
}
```

## 🛠️ Best Practices

### 1. Use clamp() for fluid values
```css
/* ✅ Good */
width: clamp(200px, 50vw, 400px)
font-size: clamp(1rem, 3vw, 1.5rem)

/* ❌ Avoid */
width: 300px
font-size: 1.2rem
```

### 2. Use CSS variables for consistency
```css
/* ✅ Good */
padding: var(--spacing-md)
font-size: var(--font-size-lg)

/* ❌ Avoid */
padding: 1rem
font-size: 1.2rem
```

### 3. Prefer relative units
```css
/* ✅ Good */
width: 100%
max-width: var(--container-max-width)
height: clamp(200px, 50vh, 400px)

/* ❌ Avoid */
width: 1200px
height: 300px
```

### 4. Test on multiple devices
- Mobile: 320px - 480px
- Tablet: 481px - 768px
- Desktop: 769px - 1200px+
- Large Desktop: 1201px+

## 🔧 Debugging

### Inspect CSS variables
```javascript
// In the browser console
getComputedStyle(document.documentElement).getPropertyValue('--spacing-md')
```

### Test breakpoints
```css
/* Add temporarily for debugging */
* {
  outline: 1px solid red
}
```

## 📚 Resources

- [CSS clamp()](https://developer.mozilla.org/en-US/docs/Web/CSS/clamp)
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design) 