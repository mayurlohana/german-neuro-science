# German Neuroscience Community Map

This project is an interactive web application built to visualize neuroscience-related institutions, research centers, and companies across Germany. It features a dynamic map component that allows users to explore and filter organizations based on their type and research fields.

## Features

- **Interactive Map**: Built with Leaflet, displaying geographic locations of various neuroscience entities.
- **Dynamic Filtering**: Filter map markers by:
  - **Organization Type**: Institutions, Companies, etc.
  - **Research Tags**: Brain-Computer Interface (BCI), Artificial Intelligence (AI), Computational Neuroscience, and more.
- **Responsive Design**: Modern and clean user interface styled with Tailwind CSS.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Map Library**: [Leaflet](https://leafletjs.com/) & [React-Leaflet](https://react-leaflet.js.org/)

## How to Start and Run

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18 or higher recommended) and npm installed on your system.

### Installation

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repo-url>
   cd NeuroScienceCommunity
   ```

2. **Install dependencies**:
   Run the following command in the project root to install the necessary packages.
   ```bash
   npm install
   ```

### Running the Development Server

1. Start the development server by running:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to [http://localhost:3000](http://localhost:3000). The application map and filters should be visible.

### Building for Production

To create an optimized production build:
```bash
npm run build
npm run start
```
