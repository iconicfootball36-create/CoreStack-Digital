/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { AuthProvider } from './contexts/AuthContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { TeamPage } from './pages/TeamPage';

function FallbackRouteBridge() {
  const navigate = useNavigate();

  useEffect(() => {
    const hash = window.location.hash;
    const params = new URLSearchParams(window.location.search);
    if (hash === '#/admin' || params.get('portal') === 'admin') {
      navigate('/admin', { replace: true });
    }
  }, [navigate]);

  return null;
}

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-28 text-center">
      <p className="text-xs font-semibold tracking-wider text-[#0866F5] uppercase">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-[#050B24] tracking-tight">
        Page not found
      </h1>
      <p className="mt-3 text-base text-slate-600">
        The page you requested could not be found on CoreStack Digital.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <FallbackRouteBridge />
          <Routes>
            <Route path="/admin" element={<AdminPage />} />
            <Route
              path="*"
              element={
                <Layout>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/products" element={<ProductsPage />} />
                    <Route path="/team" element={<TeamPage />} />
                    <Route path="/careers" element={<CareersPage />} />
                    <Route path="/contact" element={<ContactPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Layout>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
