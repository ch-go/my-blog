---
title: "ES6+ JavaScript Features"
date: "2024-01-16"
category: "JavaScript"
tags: ["es6", "modern-js", "features"]
---

# ES6+ JavaScript Features

A comprehensive guide to modern JavaScript features introduced in ES6 and later versions.

## Arrow Functions

Arrow functions provide a more concise syntax for writing functions:

```javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;
```

## Destructuring

Destructuring allows you to extract values from arrays or objects:

```javascript
// Array destructuring
const [first, second, third] = [1, 2, 3];

// Object destructuring
const { name, age } = { name: 'John', age: 30 };
```

## Template Literals

Template literals provide an easy way to create strings with embedded expressions:

```javascript
const name = 'World';
const greeting = `Hello, ${name}!`;
```

## Classes

ES6 introduced class syntax for creating objects:

```javascript
class Person {
  constructor(name) {
    this.name = name;
  }
  
  greet() {
    return `Hello, I'm ${this.name}`;
  }
}
```

## Modules

ES6 modules provide a way to organize and share code:

```javascript
// Export
export const PI = 3.14159;
export function circleArea(radius) {
  return PI * radius * radius;
}

// Import
import { PI, circleArea } from './math.js';
```
