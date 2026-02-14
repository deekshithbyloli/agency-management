# Agency Management Modal

A production-level Next.js 14 application for managing agencies and their points of contact (POCs) with a dark-themed modal interface.

## Features

- **Multi-Agency Management**: Create, edit, and delete multiple agencies with tabbed interface
- **Nested POC Management**: Manage multiple points of contact per agency
- **Form Validation**: Comprehensive Zod validation with real-time error feedback
- **Dirty Tracking**: Smart change detection with partial update support
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **localStorage Persistence**: All data persisted in browser localStorage
- **Error Indicators**: Visual error indicators on tabs with validation errors

## Tech Stack

- **Next.js 14** (App Router, client components)
- **TypeScript** (strict mode)
- **TailwindCSS** (utility-first styling)
- **shadcn/ui** (component library patterns)
- **React Hook Form** (form management)
- **Zod** (schema validation)
- **localStorage** (data persistence)

## Project Structure

```
agency-management/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page with modal trigger
│   └── globals.css         # Global styles
├── components/
│   ├── agency/
│   │   ├── AgencyManagementModal.tsx  # Main modal component
│   │   ├── AgencyTabs.tsx             # Agency tab navigation
│   │   ├── AgencyForm.tsx              # Agency form fields
│   │   ├── PocSection.tsx              # POC section container
│   │   ├── PocTabs.tsx                 # POC tab navigation
│   │   ├── PocForm.tsx                 # POC form fields
│   │   └── SaveFooter.tsx              # Footer with save/cancel
│   └── ui/
│       ├── button.tsx      # Button component
│       ├── dialog.tsx      # Modal dialog component
│       ├── input.tsx       # Input component
│       ├── textarea.tsx    # Textarea component
│       ├── select.tsx      # Select dropdown component
│       ├── tabs.tsx        # Tabs component
│       └── label.tsx       # Label component
├── hooks/
│   └── useAgencyForm.ts    # Custom hook for form management
├── lib/
│   ├── validators.ts       # Zod schemas and validation
│   ├── agency-storage.ts   # localStorage operations
│   ├── agency-diff.ts     # Change detection logic
│   └── utils.ts           # Utility functions (cn)
└── package.json
```

## Data Models

### IAgency
```typescript
interface IAgency {
  id: number;
  agencyName: string;
  agencyType: "AOR" | "PERFORMANCE_MARKETING" | "SOCIAL_MEDIA_MARKETING" | "OTHERS";
  completionDate: string; // YYYY-MM format
  notes: string;
  pocs: IAgencyPOC[];
}
```

### IAgencyPOC
```typescript
interface IAgencyPOC {
  id: number;
  gender: string;
  name: string;
  email?: string;
  countryCode?: string;
  phoneNumber?: number; // 10 digits
}
```

## Validation Rules

### Agency
- **agencyName**: 2-50 characters, must be unique across all agencies
- **agencyType**: Must be one of the predefined types
- **completionDate**: Must be current or future month (YYYY-MM format)
- **notes**: 10-250 characters

### POC
- **name**: Required
- **gender**: Required
- **email**: Valid email format (optional)
- **phoneNumber**: Exactly 10 digits (optional, requires countryCode)

## Key Features

### 1. Conditional POC Section Visibility
The POC section is only visible after all mandatory agency fields are valid (for new agencies).

### 2. Error Indicators
- Agency tabs show red border when agency has validation errors
- POC tabs show red border when POC has validation errors

### 3. Dirty Tracking
The system tracks changes and generates a diff payload:
- `agenciesToAdd`: New agencies to add
- `agenciesToUpdate`: Partial updates (only changed fields)
- `agenciesToRemove`: Agencies to remove

### 4. Save Button Logic
Save button is enabled only when:
- There are unsaved changes
- No validation errors exist

### 5. Responsive Design
- **Desktop**: Centered modal (max-w-4xl), horizontal tabs
- **Tablet**: Scrollable modal (max-w-3xl), wrapping tabs
- **Mobile**: Full-screen modal, stacked inputs, sticky footer

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Usage

```tsx
import { AgencyManagementModal } from "@/components/agency/AgencyManagementModal";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>
      <AgencyManagementModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}
```

## Performance Optimizations

- Memoized components to prevent unnecessary re-renders
- `useFieldArray` for efficient nested array management
- Stable keys for list items
- Optimized form validation with `onChange` mode
- Computed values memoized with `useMemo`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
## Project Links
Live Demo: https://agency-management-form.vercel.app/

GitHub Repository: https://github.com/deekshithbyloli/agency-management
## License

MIT
