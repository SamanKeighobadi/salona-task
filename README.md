# Solana Task


## Tech Stack
- **Package Manager**: `pnpm`
- **Frontend**: React, TypeScript
- **Styling**: TailwindCSS, DaisyUI
- **Data Fetching**: Axios, React Query
- **Icons**: Heroicons

## Project Structure
```
src/
├── apis/
│   └── Api.ts                # Axios instance configuration
├── components/
│   ├── products/
│   │   ├── ProductCard.tsx   # Product card component
│   │   └── ProductsList.tsx  
│   ├── pagination/
│   │   └── Pagination.tsx    # Pagination component with ellipsis support
│   ├── ui/
│   │   └── SearchBox.tsx     # Search input component 
│   └── common/
│       └── Footer.tsx        # Responsive footer with email link and pulsing icon
├── configs/
│   └── config.ts             # Base URL and global configurations
├── hooks/
│   ├── useDebounce.ts       # Custom hook for debouncing search input
│   └── useFetchProducts.ts  # Custom hook for fetching products with React Query
├── services/
│   └── product.services.ts   # HTTP methods for product API calls
├── types/
│   └── product.types.ts      # TypeScript types for products
├── utils/
│   └── Skeleton.tsx          # Skeleton loader component
├── pages/
│   └── ProductsPage.tsx      # Main page for listing and searching products
```

## Setup and Installation
1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Run the development server**:
   ```bash
   pnpm dev
   ```



## Dependencies
- `react`, `react-dom`
- `typescript`
- `tailwindcss`, `daisyui`
- `axios`, `@tanstack/react-query`
- `@heroicons/react`
- `pnpm` (package manager)

Install them using:
```bash
pnpm add react react-dom typescript tailwindcss daisyui axios @tanstack/react-query @heroicons/react
```
