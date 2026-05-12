import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

import LanguageSelector from '../components/shared/LanguageSelector';
import { Button } from '../components/ui/button';
import { useI18n } from '../lib/i18n.jsx';

export default function Landing() {
  const { t } = useI18n();

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold">{t('appName')}</span>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSelector />

            <Link to="/login">
              <Button variant="ghost" size="sm">
                {t('login')}
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-4 py-20">
        <p className="mb-6 inline-flex rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
          {t('trustedBy')}
        </p>

        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight text-foreground sm:text-6xl">
          {t('tagline')}
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          {t('landingDescription')}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/department-select">
            <Button size="lg">
              {t('getStarted')}
            </Button>
          </Link>

          <Link to="/login">
            <Button variant="outline" size="lg">
              {t('companyLogin')}
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}