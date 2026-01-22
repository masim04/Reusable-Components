# React Component Library

## Project Description
This project is a **React component library** containing reusable UI components built with **Tailwind CSS**. The library includes:

- **Button**: Supports `primary` and `secondary` variants, and sizes `sm`, `md`, `lg`. Handles click events.
- **Card**: A flexible container with optional `title` and `footer`. Supports variants `shadow` and `outlined`.
- **Modal**: A popup component controlled by the parent via `isOpen` and `onClose` props.

The goal of this project is to provide **prop-driven, reusable, and responsive components** that can be easily integrated into React applications.

## Installation Instructions

1. Clone the repository:
```bash
git clone <repository_url>
```

2. Navigate to the project folder:
```bash
cd my-component-library
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm start
```

## Usage Guidelines

1. Import components from the library:
```jsx
import { Button, Card, Modal } from './components';
```

2. Use components in your App.jsx:
```jsx
import React, { useState } from 'react';
import { Button, Card, Modal } from './components';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-6 space-y-6">
      {/* Button */}
      <Button variant="primary" size="md" onClick={() => alert('Clicked!')}>Click Me</Button>

      {/* Card */}
      <Card title="Sample Card" footer={<Button onClick={() => alert('Footer Clicked')}>Action</Button>}>
        <p>Card content goes here</p>
      </Card>

      {/* Modal */}
      <Button onClick={() => setIsModalOpen(true)}>Open Modal</Button>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Demo Modal">
        <p>This is modal content.</p>
      </Modal>
    </div>
  );
}

export default App;
```

3. Customize variants, sizes, and content as needed.

---

This README provides a clear overview of the project, installation steps, and usage instructions for integrating the components into a React application.

