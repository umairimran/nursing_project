# Nursing Layout Software - Frontend

A modern React/Next.js frontend for the Nursing Layout Software that allows you to create and manage surgical procedure layouts with drag-and-drop equipment placement.

## Features

- **Equipment Library**: Browse and select from different types of medical equipment
- **Interactive Canvas**: Click-to-place equipment on a grid-based canvas
- **Procedure Management**: Create and manage different surgical procedures
- **Equipment Properties**: Adjust position, rotation, and properties of placed equipment
- **Modern UI**: Clean, professional interface with responsive design

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Backend server running on port 3001 (see backend README)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

### 1. Select a Procedure
- Use the dropdown in the header to select an existing procedure
- Or click "New Procedure" to create a new one

### 2. Add Equipment
- Browse the equipment library in the left sidebar
- Click on any equipment item to select it
- Click anywhere on the canvas to place the selected equipment

### 3. Manage Equipment
- Click on placed equipment to select it
- Use the properties panel on the right to:
  - Adjust X/Y position
  - Change rotation (90° increments)
  - View equipment details
- Use the control buttons above equipment to:
  - Rotate equipment (if supported)
  - Delete equipment

### 4. Save Your Work
- Click the "Save" button in the header to save your layout
- Changes are automatically synchronized with the backend

## Equipment Categories

The software supports various types of medical equipment:

- **Beds**: Surgical tables and patient beds
- **Anesthesia**: Anesthesia machines and equipment
- **Monitors**: Patient monitoring devices
- **Equipment**: General medical equipment
- **Tables**: Surgical tables and work surfaces
- **Carts**: Mobile equipment carts
- **Machines**: Medical machines and devices

## Technical Details

- **Framework**: Next.js 15 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React hooks
- **API Integration**: RESTful API calls to backend

## Development

### Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main application page
├── components/         # React components
│   ├── Header.tsx      # Application header
│   ├── EquipmentSidebar.tsx  # Equipment library
│   └── LayoutCanvas.tsx      # Main canvas
└── types/             # TypeScript type definitions
    └── index.ts       # Application types
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Troubleshooting

### Backend Connection Issues
- Ensure the backend server is running on port 3001
- Check that MongoDB is running and accessible
- Verify CORS settings in the backend

### Equipment Not Loading
- Check the browser console for API errors
- Verify that equipment types exist in the database
- Ensure the backend API endpoints are working

### Canvas Issues
- Clear browser cache if equipment placement seems off
- Check that the canvas container has proper dimensions
- Verify that equipment types have valid dimensions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of the Nursing Layout Software suite.
