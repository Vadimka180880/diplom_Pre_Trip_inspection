import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpFromLine,
  Car,
  HardHat,
  MoreHorizontal,
  Package,
  Shield,
  Truck,
  Wrench,
} from 'lucide-react';

import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import LanguageSelector from '../components/shared/LanguageSelector';
import ThemeToggle from '../components/shared/ThemeToggle';
import { useI18n } from '../lib/i18n.jsx';

const departments = [
  { key: 'trucking', icon: Truck, color: 'bg-blue-500' },
  { key: 'construction', icon: HardHat, color: 'bg-amber-500' },
  { key: 'boomLift', icon: ArrowUpFromLine, color: 'bg-orange-500' },
  { key: 'delivery', icon: Package, color: 'bg-emerald-500' },
  { key: 'taxi', icon: Car, color: 'bg-purple-500' },
  { key: 'serviceVehicles', icon: Wrench, color: 'bg-cyan-500' },
  { key: 'other', icon: MoreHorizontal, color: 'bg-gray-500' },
];

export default function DepartmentSelect() {
  const { t } = useI18n();
  const navigate = useNavigate();

  const handleDepartmentSelect = (departmentKey) => {
    localStorage.setItem('fleetcheck-department', departmentKey);
    navigate('/company-setup');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link to="/">
              <Button variant="ghost" size="icon" aria-label="Back to home">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>

            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Shield className="h-4 w-4 text-primary-foreground" />
              </div>

              <span className="font-bold text-foreground">{t('appName')}</span>
            </Link>
          </div>

          <div className="flex items-center gap-1">
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10 text-center"
        >
          <h1 className="mb-3 text-3xl font-bold text-foreground sm:text-4xl">
            {t('selectDepartment')}
          </h1>

          <p className="text-lg text-muted-foreground">
            {t('selectDepartmentDesc')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department, index) => {
            const Icon = department.icon;

            return (
              <motion.div
                key={department.key}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
              >
                <Card
                  role="button"
                  tabIndex={0}
                  className="group cursor-pointer border-2 transition-all hover:border-primary/30 hover:shadow-lg"
                  onClick={() => handleDepartmentSelect(department.key)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      handleDepartmentSelect(department.key);
                    }
                  }}
                >
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div
                      className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${department.color} transition-transform group-hover:scale-110`}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </div>

                    <h3 className="font-semibold text-foreground">
                      {t(department.key)}
                    </h3>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </main>
    </div>
  );
}