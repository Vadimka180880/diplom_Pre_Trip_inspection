import { Route, Routes } from 'react-router-dom';

import { I18nProvider } from './lib/i18n.jsx';
import { ThemeProvider } from './lib/theme.jsx';

import Landing from './pages/Landing.jsx';
import DepartmentSelect from './pages/DepartmentSelect.jsx';

function PlaceholderPage({ title, description }) {
  return (
    <main className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto max-w-4xl rounded-xl border bg-card p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-primary">{title}</h1>
        <p className="mt-3 text-muted-foreground">{description}</p>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <ThemeProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/department-select" element={<DepartmentSelect />} />

          <Route
            path="/company-setup"
            element={
              <PlaceholderPage
                title="Company Setup"
                description="This page will be migrated in the next steps."
              />
            }
          />

          <Route
            path="/login"
            element={
              <PlaceholderPage
                title="Login"
                description="Login page will be migrated after Department Select."
              />
            }
          />

          <Route
            path="/register"
            element={
              <PlaceholderPage
                title="Register"
                description="Company registration page will be added later."
              />
            }
          />

          <Route
            path="/driver-register"
            element={
              <PlaceholderPage
                title="Driver Registration"
                description="Driver self-registration page will be added later."
              />
            }
          />

          <Route
            path="*"
            element={
              <PlaceholderPage
                title="404"
                description="Page not found."
              />
            }
          />
        </Routes>
      </ThemeProvider>
    </I18nProvider>
  );
}