# Transactions Page – React Technical Assessment

This project is a simple Transactions List Page built as part of a frontend technical assessment.  
It displays a list of transactions and allows filtering by transaction status.

The goal of this project is clarity and correctness rather than visual polish or over-engineering.

---

## Tech Stack

- React
- TypeScript
- Vite
- SWC
- shadcn/ui
- Tailwind CSS
- npm

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (v18 or higher recommended)
- npm

---

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>

cd <project-folder>

npm install
```

## 🎯 Your Approach

### Project Structure & Architecture

I built a single-page application with a focus on clean code and maintanability:

1. **TypeScript for Type Safety**

   - Defined strict interfaces for Transaction data
   - Used union types for status values ('Success' | 'Failed' | 'Pending')
   - Prevented runtime errors with compile-time type checking

2. **Component Design**

   - Created reusable StatusBadge component with color-coded indicators
   - Used shadcn components for consistent, accessible UI
   - Implemented responsive design with Tailwind CSS breakpoints

3. **State Management**

   - Used React hooks (useState, useMemo) for local state management
   - Implemented efficient filtering with memoization

4. **Data Flow**
   - Mock data stored as TypeScript constants
   - Real-time filtering without API calls
   - Formatted currency (₦) and dates for better readability

---

## 🤖 AI Tools Used and How

### Tools Used

- **DeepSeek AI** for code generation and problem-solving

### How I Used AI

1. **Initial Scaffolding**

   - Generated the basic React component structure
   - Created TypeScript interfaces for transaction data
   - Set up Tailwind CSS configuration suggestions

2. **Problem Solving**

   - Debugged TypeScript type errors (especially with status filtering)
   - Optimized filtering logic using useMemo
   - Fixed responsive design issues

3. **Code Review**

   - Validated component structure and best practices
   - Suggested improvements for accessibility
   - Helped with shadcn component integration

4. **Documentation**
   - Assisted in creating this README file
   - Generated setup instructions
   - Formatted code examples properly

### My Approach with AI

I used AI as an assistant rather than a code generator. I:

- Provided specific requirements and constraints
- Reviewed and understood all AI-generated code
- Modified code to fit my understanding and preferences
- Used AI suggestions as starting points, not final solutions
- Always tested and validated the code myself

---

## 📈 What I'd Improve With More Time

### 1. **Enhanced Features**

- **Search Functionality**: Add search by Transaction ID or amount range
- **Pagination**: Implement pagination for handling large datasets
- **Bulk Actions**: Select multiple transactions for batch operations
- **Detailed View**: Click on a transaction to see more details in a modal

### 2. **UI/UX Improvements**

- **Animations**: Smooth transitions for filter changes
- **Loading States**: Skeleton loaders for better perceived performance
- **Empty States**: Better design for no results found
- **Keyboard Navigation**: Full keyboard support for accessibility

### 3. **Code Quality**

- **Component Extraction**: Break down large components into smaller ones
- **Custom Hooks**: Extract filtering logic into reusable hooks
- **Error Boundaries**: Implement error handling for better resilience
