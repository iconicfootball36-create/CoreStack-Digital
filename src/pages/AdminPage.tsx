import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Database,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../contexts/AuthContext';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  adminDeleteApplication,
  adminDeleteEnquiry,
  adminDeleteJobOpening,
  adminDeleteProductListing,
  adminDeleteTeamMember,
  adminFetchAllJobOpenings,
  adminFetchAllProducts,
  adminFetchAllTeamMembers,
  adminFetchApplications,
  adminFetchEnquiries,
  adminSaveJobOpening,
  adminSaveProductListing,
  adminSaveTeamMember,
  adminSeedBaselineCatalog,
  adminUpdateApplicationStatus,
  adminUpdateEnquiryStatus,
} from '../lib/dataService';
import type {
  ApplicationStatus,
  CareerApplication,
  ContactEnquiry,
  EnquiryStatus,
  JobOpening,
  ProductListing,
  ProductStatus,
  TeamMember,
} from '../types';

type AdminTab = 'applications' | 'enquiries' | 'team' | 'products' | 'jobs';

export function AdminPage() {
  usePageMeta('Admin Console – CoreStack Digital', 'Authorized CoreStack Digital administration.');

  const { user, authReady, isAdmin, checkingAdmin, signInWithGoogle, logout } = useAuth();
  const [tab, setTab] = useState<AdminTab>('applications');
  const [loadingData, setLoadingData] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [applications, setApplications] = useState<CareerApplication[]>([]);
  const [enquiries, setEnquiries] = useState<ContactEnquiry[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [products, setProducts] = useState<ProductListing[]>([]);
  const [jobs, setJobs] = useState<JobOpening[]>([]);

  // Inline creation states
  const [newMember, setNewMember] = useState({
    fullName: '',
    identityTag: '',
    position: '',
    photoUrl: '',
    linkedinUrl: '',
  });
  const [newProduct, setNewProduct] = useState({
    slug: '',
    name: '',
    category: '',
    status: 'Planned' as ProductStatus,
    description: '',
    featuresText: '',
    websiteUrl: '',
  });
  const [newJob, setNewJob] = useState({
    title: '',
    department: '',
    commitmentType: 'Volunteer / Internship',
    location: 'Remote',
    summary: '',
    responsibilitiesText: '',
  });

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoadingData(true);
    setActionError(null);
    try {
      const [apps, enqs, tm, prods, jbs] = await Promise.all([
        adminFetchApplications(),
        adminFetchEnquiries(),
        adminFetchAllTeamMembers(),
        adminFetchAllProducts(),
        adminFetchAllJobOpenings(),
      ]);
      setApplications(apps);
      setEnquiries(enqs);
      setTeam(tm);
      setProducts(prods);
      setJobs(jbs);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to load admin records.');
    } finally {
      setLoadingData(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (authReady && isAdmin) {
      void loadAll();
    }
  }, [authReady, isAdmin, loadAll]);

  const handleSeedCatalog = async () => {
    setActionError(null);
    setNotice(null);
    try {
      await adminSeedBaselineCatalog();
      setNotice('Confirmed team, products, and job openings synced to Firestore.');
      await loadAll();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Sync failed.');
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMember.fullName.trim() || !newMember.position.trim() || !newMember.photoUrl.trim()) {
      return;
    }
    try {
      await adminSaveTeamMember(
        {
          id: '',
          fullName: newMember.fullName,
          identityTag: newMember.identityTag,
          position: newMember.position,
          photoUrl: newMember.photoUrl,
          linkedinUrl: newMember.linkedinUrl,
          displayOrder: team.length + 1,
          active: true,
        },
        true
      );
      setNewMember({ fullName: '', identityTag: '', position: '', photoUrl: '', linkedinUrl: '' });
      setNotice('Team member added.');
      await loadAll();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to add team member.');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.slug.trim() || !newProduct.description.trim()) {
      return;
    }
    try {
      await adminSaveProductListing(
        {
          id: '',
          slug: newProduct.slug,
          name: newProduct.name,
          category: newProduct.category || 'Software',
          status: newProduct.status,
          description: newProduct.description,
          features: newProduct.featuresText
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
          websiteUrl: newProduct.websiteUrl,
          displayOrder: products.length + 1,
          active: true,
        },
        true
      );
      setNewProduct({
        slug: '',
        name: '',
        category: '',
        status: 'Planned',
        description: '',
        featuresText: '',
        websiteUrl: '',
      });
      setNotice('Product listing added.');
      await loadAll();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to add product.');
    }
  };

  const handleAddJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newJob.title.trim() || !newJob.summary.trim()) {
      return;
    }
    try {
      await adminSaveJobOpening(
        {
          id: '',
          title: newJob.title,
          department: newJob.department || 'General',
          commitmentType: newJob.commitmentType,
          location: newJob.location,
          summary: newJob.summary,
          responsibilities: newJob.responsibilitiesText
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          isOpen: true,
          displayOrder: jobs.length + 1,
        },
        true
      );
      setNewJob({
        title: '',
        department: '',
        commitmentType: 'Volunteer / Internship',
        location: 'Remote',
        summary: '',
        responsibilitiesText: '',
      });
      setNotice('Job opening published.');
      await loadAll();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to add job opening.');
    }
  };

  if (!authReady || checkingAdmin) {
    return (
      <div className="min-h-screen bg-[#F5F8FF] flex items-center justify-center p-6">
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <Loader2 className="w-5 h-5 animate-spin text-[#0866F5]" />
          <span>Verifying authorization...</span>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#050B24] text-white flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white text-[#050B24] rounded-xl p-8 border border-slate-200">
          <BrandLogo variant="dark" size="sm" />
          <div className="mt-6 flex items-center gap-2 text-[#0866F5]">
            <Shield className="w-5 h-5" />
            <h1 className="font-display text-xl font-bold">CoreStack Admin Portal</h1>
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Restricted management workspace for team members, product listings, job openings,
            applications, and enquiries.
          </p>

          {user && !isAdmin && (
            <div className="mt-4 p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
              Signed in as <strong>{user.email}</strong>, which does not have administrator
              permissions.
            </div>
          )}

          <div className="mt-6 flex flex-col gap-3">
            {!user ? (
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors"
              >
                Sign in with Google
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void logout()}
                className="w-full py-3 px-4 text-sm font-semibold text-[#050B24] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              >
                Sign out
              </button>
            )}
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#050B24] py-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to public website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F8FF] text-[#050B24]">
      <header className="bg-[#050B24] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <BrandLogo variant="light" size="sm" />
            <span className="text-xs text-slate-400 hidden sm:inline">Admin Console</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-xs font-medium text-slate-300 hover:text-white whitespace-nowrap"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-white/10 hover:bg-white/20 rounded-md transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight">
              Management Dashboard
            </h1>
            <p className="text-xs text-slate-600 mt-1">Signed in as {user.email}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void handleSeedCatalog()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#050B24] bg-white border border-slate-300 hover:border-[#0866F5] rounded-lg transition-colors"
            >
              <Database className="w-3.5 h-3.5 text-[#0866F5]" />
              <span>Sync Baseline Catalog to Firestore</span>
            </button>
            <button
              type="button"
              onClick={() => void loadAll()}
              disabled={loadingData}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="mb-6 bg-white border border-emerald-200 rounded-lg px-4 py-3 text-xs text-emerald-800">
            {notice}
          </div>
        )}
        {actionError && (
          <div className="mb-6 bg-white border border-red-200 rounded-lg px-4 py-3 text-xs text-red-700">
            {actionError}
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg mb-8 w-fit">
          {(
            [
              { id: 'applications', label: `Applications (${applications.length})` },
              { id: 'enquiries', label: `Enquiries (${enquiries.length})` },
              { id: 'team', label: `Team (${team.length})` },
              { id: 'products', label: `Products (${products.length})` },
              { id: 'jobs', label: `Job Openings (${jobs.length})` },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#050B24] text-white'
                  : 'text-slate-600 hover:text-[#050B24]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Applications Tab */}
        {tab === 'applications' && (
          <div className="space-y-4">
            {applications.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
                No career applications submitted yet.
              </div>
            ) : (
              applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold">{app.fullName}</h2>
                      <p className="text-xs text-slate-500">
                        {app.position} · {app.location} · {app.email} · WhatsApp: {app.whatsappNumber}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          void adminUpdateApplicationStatus(
                            app.id,
                            e.target.value as ApplicationStatus
                          ).then(loadAll)
                        }
                        aria-label={`Status for ${app.fullName}`}
                        className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white"
                      >
                        <option value="submitted">submitted</option>
                        <option value="reviewing">reviewing</option>
                        <option value="shortlisted">shortlisted</option>
                        <option value="archived">archived</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void adminDeleteApplication(app.id).then(loadAll)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded"
                        aria-label={`Delete application from ${app.fullName}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700">
                    <strong>Skills:</strong> {app.relevantSkills}
                  </p>
                  <p className="text-xs text-slate-700">
                    <strong>Motivation:</strong> {app.motivation}
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs text-[#0866F5]">
                    <a href={app.portfolioUrl} target="_blank" rel="noopener noreferrer">
                      Portfolio / GitHub
                    </a>
                    {app.linkedinUrl && (
                      <a href={app.linkedinUrl} target="_blank" rel="noopener noreferrer">
                        LinkedIn
                      </a>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Enquiries Tab */}
        {tab === 'enquiries' && (
          <div className="space-y-4">
            {enquiries.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
                No contact enquiries received yet.
              </div>
            ) : (
              enquiries.map((enq) => (
                <div
                  key={enq.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-lg font-bold">{enq.subject}</h2>
                      <p className="text-xs text-slate-500">
                        {enq.fullName} ({enq.email})
                        {enq.organization ? ` · ${enq.organization}` : ''} · {enq.enquiryType}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          void adminUpdateEnquiryStatus(
                            enq.id,
                            e.target.value as EnquiryStatus
                          ).then(loadAll)
                        }
                        aria-label={`Status for ${enq.subject}`}
                        className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-md bg-white"
                      >
                        <option value="new">new</option>
                        <option value="in_progress">in_progress</option>
                        <option value="resolved">resolved</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => void adminDeleteEnquiry(enq.id).then(loadAll)}
                        className="p-1.5 text-slate-400 hover:text-red-600 rounded"
                        aria-label={`Delete enquiry ${enq.subject}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm text-slate-700">{enq.message}</p>
                </div>
              ))
            )}
          </div>
        )}

        {/* Team Tab */}
        {tab === 'team' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddMember}
              className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#0866F5]" />
                <span>Add Team Member</span>
              </h2>
              <input
                type="text"
                required
                placeholder="Full name"
                value={newMember.fullName}
                onChange={(e) => setNewMember({ ...newMember, fullName: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Professional identity tag (optional)"
                value={newMember.identityTag}
                onChange={(e) => setNewMember({ ...newMember, identityTag: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Position"
                value={newMember.position}
                onChange={(e) => setNewMember({ ...newMember, position: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Photo URL or /assets/..."
                value={newMember.photoUrl}
                onChange={(e) => setNewMember({ ...newMember, photoUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="url"
                placeholder="LinkedIn URL (optional)"
                value={newMember.linkedinUrl}
                onChange={(e) => setNewMember({ ...newMember, linkedinUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg"
              >
                Save Team Member
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {team.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-500">
                  No Firestore team records yet. Click &ldquo;Sync Baseline Catalog to Firestore&rdquo;
                  above to manage confirmed members here.
                </div>
              ) : (
                team.map((m) => (
                  <div
                    key={m.id}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display font-bold text-sm">{m.fullName}</p>
                      <p className="text-xs text-slate-500">
                        {m.position}
                        {m.identityTag ? ` · ${m.identityTag}` : ''} ·{' '}
                        {m.active ? 'Active' : 'Hidden'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void adminDeleteTeamMember(m.id).then(loadAll)}
                      className="p-2 text-slate-400 hover:text-red-600"
                      aria-label={`Remove ${m.fullName}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Products Tab */}
        {tab === 'products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddProduct}
              className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#0866F5]" />
                <span>Add Product Listing</span>
              </h2>
              <input
                type="text"
                required
                placeholder="Product name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Slug (lowercase-hyphens)"
                value={newProduct.slug}
                onChange={(e) => setNewProduct({ ...newProduct, slug: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Category"
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <select
                value={newProduct.status}
                onChange={(e) =>
                  setNewProduct({ ...newProduct, status: e.target.value as ProductStatus })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Live">Live</option>
                <option value="In Development">In Development</option>
                <option value="Planned">Planned</option>
              </select>
              <textarea
                rows={3}
                required
                placeholder="Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                placeholder="Features (comma-separated)"
                value={newProduct.featuresText}
                onChange={(e) => setNewProduct({ ...newProduct, featuresText: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="url"
                placeholder="Website URL (optional)"
                value={newProduct.websiteUrl}
                onChange={(e) => setNewProduct({ ...newProduct, websiteUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg"
              >
                Save Product
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {products.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-500">
                  No Firestore product records yet. Click &ldquo;Sync Baseline Catalog to
                  Firestore&rdquo; above to manage products here.
                </div>
              ) : (
                products.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display font-bold text-sm">{p.name}</p>
                      <p className="text-xs text-slate-500">
                        {p.category} · {p.status}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void adminDeleteProductListing(p.id).then(loadAll)}
                      className="p-2 text-slate-400 hover:text-red-600"
                      aria-label={`Remove ${p.name}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Jobs Tab */}
        {tab === 'jobs' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleAddJob}
              className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold flex items-center gap-2">
                <Plus className="w-4 h-4 text-[#0866F5]" />
                <span>Add Job Opening</span>
              </h2>
              <input
                type="text"
                required
                placeholder="Role title"
                value={newJob.title}
                onChange={(e) => setNewJob({ ...newJob, title: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Department"
                value={newJob.department}
                onChange={(e) => setNewJob({ ...newJob, department: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Commitment type (e.g. Volunteer / Internship)"
                value={newJob.commitmentType}
                onChange={(e) => setNewJob({ ...newJob, commitmentType: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <input
                type="text"
                required
                placeholder="Location"
                value={newJob.location}
                onChange={(e) => setNewJob({ ...newJob, location: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={3}
                required
                placeholder="Role summary"
                value={newJob.summary}
                onChange={(e) => setNewJob({ ...newJob, summary: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <textarea
                rows={3}
                placeholder="Responsibilities (one per line)"
                value={newJob.responsibilitiesText}
                onChange={(e) =>
                  setNewJob({ ...newJob, responsibilitiesText: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button
                type="submit"
                className="w-full py-2.5 text-sm font-semibold text-white bg-[#0866F5] hover:bg-[#0654cc] rounded-lg"
              >
                Save Opening
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              {jobs.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-sm text-slate-500">
                  No Firestore job openings yet. Click &ldquo;Sync Baseline Catalog to
                  Firestore&rdquo; above to manage openings here.
                </div>
              ) : (
                jobs.map((j) => (
                  <div
                    key={j.id}
                    className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-display font-bold text-sm">{j.title}</p>
                      <p className="text-xs text-slate-500">
                        {j.department} · {j.commitmentType} · {j.isOpen ? 'Open' : 'Closed'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void adminDeleteJobOpening(j.id).then(loadAll)}
                      className="p-2 text-slate-400 hover:text-red-600"
                      aria-label={`Remove ${j.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
