import { Route, Routes } from 'react-router-dom';

import { I18nProvider } from './lib/i18n.jsx';
import { ThemeProvider } from './lib/theme.jsx';

import Landing from './pages/Landing.jsx';

function PlaceholderPage({ title }) {
  return (
    <main className="min-h-screen bg-background p-10 text-foreground">
      <h1 className="text-3xl font-bold text-primary">{title}</h1>
      <p className="mt-4 text-muted-foreground">
        This page will be added in the next step.
      </p>
    </main>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route
            path="/department-select"
            element={<PlaceholderPage title="Department Select" />}
          />
          <Route path="/login" element={<PlaceholderPage title="Login" />} />
          <Route
            path="/driver-register"
            element={<PlaceholderPage title="Driver Registration" />}
          />
        </Routes>
      </ThemeProvider>
    </I18nProvider>
  );
}