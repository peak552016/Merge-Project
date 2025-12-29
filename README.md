# Merge Sorted Arrays Project

This project is a TypeScript implementation of a specialized merge sort algorithm. It merges three integer arrays with specific sorting directions into a single ascending sorted array, **without using any built-in sort functions**.

## Problem Statement

Create a function `merge(int[] collection_1, int[] collection_2, int[] collection_3): int[]`

- **Input Constraints:**
  - `collection_1`: Sorted from Max to Min (Descending)
  - `collection_2`: Sorted from Min to Max (Ascending)
  - `collection_3`: Sorted from Min to Max (Ascending)
- **Output:** A single array sorted from Min to Max.
- **Requirement:** Do not use built-in sort functions.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation
### 1. Clone the repository:

   ```bash
   git clone <YOUR_REPO_URL>
   ```

### 2. Install dependencies:
```bash
npm install
```

### 3. Usage
Running Unit Tests
This project uses Jest for unit testing. To execute the test suite, run:

```bash
npm test
```

Or 
```bash
npx jest
```
