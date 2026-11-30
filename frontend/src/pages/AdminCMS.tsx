import { FC, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Job {
  _id?: string;
  id: string;
  title: string;
  field: string;
  experience: string;
  location: string;
  preferredGender?: string;
  shortDescription: string;
  fullDescription: string[];
  responsibilities: string[];
  skills: string[];
  isActive: boolean;
  createdAt?: string;
}

interface Application {
  _id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  totalExperience: string;
  currentCtc: string;
  expectedCtc: string;
  noticePeriod: string;
  linkedin: string;
  resumeFileName: string;
  resumeFileSize: string;
  status: 'New' | 'Reviewed' | 'Shortlisted' | 'Rejected';
  notes: string;
  createdAt: string;
}

interface Inquiry {
  _id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  selectedCompany: string;
  targetEmail: string;
  message: string;
  status: 'New' | 'In Review' | 'Contacted' | 'Closed';
  createdAt: string;
}

export const AdminCMS: FC = () => {
  // Authentication
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('theta_admin_token'));
  const [adminUser, setAdminUser] = useState<string | null>(() => localStorage.getItem('theta_admin_user'));
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Active Tab: 'jobs' | 'applications' | 'inquiries' | 'email_settings'
  const [activeTab, setActiveTab] = useState<'jobs' | 'applications' | 'inquiries' | 'email_settings'>('applications');

  // Data states
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Email Setting state
  const [emailSetting, setEmailSetting] = useState({
    isEnabled: true,
    senderName: 'THETA HR Department',
    replyTo: 'careers@thetacontrols.com',
    subject: 'Application Received - {job_title} | THETA Controls',
    body: 'Dear {candidate_name},\n\nThank you for your interest in joining THETA Controls & Systems. We have safely received your profile and resume for the role of {job_title}.\n\nOur talent acquisition team will review your qualifications against our engineering benchmarks. If shortlisted, we will reach out to you directly to schedule an interview.\n\nBest regards,\nTHETA Controls HR Team\nPune, India',
  });
  const [savingEmail, setSavingEmail] = useState(false);

  // Filter & Search states
  const [appSearch, setAppSearch] = useState('');
  const [appStatusFilter, setAppStatusFilter] = useState('All');
  const [inquirySearch, setInquirySearch] = useState('');

  // Modals
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [jobFormData, setJobFormData] = useState({
    title: '',
    field: '',
    experience: '',
    location: 'Electronic Estate, Pune',
    preferredGender: 'Any / Equal Opportunity',
    shortDescription: '',
    fullDescriptionText: '',
    responsibilitiesText: '',
    skillsText: '',
    isActive: true,
  });

  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  // Auto clear message
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => setMessage(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [message]);

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();

      if (data.success && data.data?.token) {
        localStorage.setItem('theta_admin_token', data.data.token);
        localStorage.setItem('theta_admin_user', data.data.email);
        setToken(data.data.token);
        setAdminUser(data.data.email);
      } else {
        setLoginError(data.message || 'Invalid email or password');
      }
    } catch {
      setLoginError('Could not reach backend server. Ensure backend is running.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('theta_admin_token');
    localStorage.removeItem('theta_admin_user');
    setToken(null);
    setAdminUser(null);
  };

  // Fetch Data
  const fetchData = async () => {
    if (!token) return;
    setLoading(true);

    try {
      // 1. Fetch Jobs
      const jobsRes = await fetch('/api/jobs?all=true');
      const jobsData = await jobsRes.json();
      if (jobsData.success) setJobs(jobsData.data);

      // 2. Fetch Applications
      const appsRes = await fetch('/api/applications', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const appsData = await appsRes.json();
      if (appsData.success) setApplications(appsData.data);

      // 3. Fetch Inquiries
      const inqRes = await fetch('/api/inquiries', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const inqData = await inqRes.json();
      if (inqData.success) setInquiries(inqData.data);

      // 4. Fetch Email Settings
      const emailRes = await fetch('/api/settings/email', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const emailData = await emailRes.json();
      if (emailData.success && emailData.data) {
        setEmailSetting({
          isEnabled: emailData.data.isEnabled ?? true,
          senderName: emailData.data.senderName || 'THETA HR Department',
          replyTo: emailData.data.replyTo || 'careers@thetacontrols.com',
          subject: emailData.data.subject || 'Application Received - {job_title} | THETA Controls',
          body: emailData.data.body || '',
        });
      }
    } catch {
      setMessage({ type: 'error', text: 'Error connecting to database backend.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchData();
    }
  }, [token]);

  // Open Job Modal
  const handleOpenJobModal = (job?: Job) => {
    if (job) {
      setEditingJob(job);
      setJobFormData({
        title: job.title,
        field: job.field,
        experience: job.experience,
        location: job.location,
        preferredGender: job.preferredGender || 'Any / Equal Opportunity',
        shortDescription: job.shortDescription,
        fullDescriptionText: (job.fullDescription || []).join('\n'),
        responsibilitiesText: (job.responsibilities || []).join('\n'),
        skillsText: (job.skills || []).join(', '),
        isActive: job.isActive,
      });
    } else {
      setEditingJob(null);
      setJobFormData({
        title: '',
        field: 'Industrial Automation & PLC',
        experience: '2–5 Years Experience',
        location: 'Electronic Estate, Pune',
        preferredGender: 'Any / Equal Opportunity',
        shortDescription: '',
        fullDescriptionText: '',
        responsibilitiesText: '',
        skillsText: '',
        isActive: true,
      });
    }
    setIsJobModalOpen(true);
  };

  // Save Job
  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    const payload = {
      title: jobFormData.title,
      field: jobFormData.field,
      experience: jobFormData.experience,
      location: jobFormData.location,
      preferredGender: jobFormData.preferredGender,
      shortDescription: jobFormData.shortDescription,
      fullDescription: jobFormData.fullDescriptionText.split('\n').filter(Boolean),
      responsibilities: jobFormData.responsibilitiesText.split('\n').filter(Boolean),
      skills: jobFormData.skillsText.split(',').map((s) => s.trim()).filter(Boolean),
      isActive: jobFormData.isActive,
    };

    try {
      const url = editingJob ? `/api/jobs/${editingJob.id || editingJob._id}` : '/api/jobs';
      const method = editingJob ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: editingJob ? 'Job updated successfully!' : 'New job posted successfully!' });
        setIsJobModalOpen(false);
        fetchData();
      } else {
        setMessage({ type: 'error', text: data.message || 'Error saving job' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Server communication error' });
    }
  };

  // Toggle Job Active Status
  const handleToggleJob = async (jobId: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/jobs/${jobId}/toggle`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: data.message });
        fetchData();
      }
    } catch {
      setMessage({ type: 'error', text: 'Error toggling job status' });
    }
  };

  // Delete Job
  const handleDeleteJob = async (jobId: string, title: string) => {
    if (!token) return;
    if (!window.confirm(`Are you sure you want to delete job "${title}"?`)) return;

    try {
      const res = await fetch(`/api/jobs/${jobId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: 'Job deleted successfully' });
        fetchData();
      }
    } catch {
      setMessage({ type: 'error', text: 'Error deleting job' });
    }
  };

  // Update Application Status
  const handleUpdateAppStatus = async (appId: string, newStatus: Application['status']) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/applications/${appId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setApplications((prev) => prev.map((a) => (a._id === appId ? { ...a, status: newStatus } : a)));
        setMessage({ type: 'success', text: `Status updated to ${newStatus}` });
      }
    } catch {
      setMessage({ type: 'error', text: 'Error updating application status' });
    }
  };

  // Download Resume
  const handleDownloadResume = (appId: string, filename: string) => {
    if (!token) return;
    window.open(`/api/applications/${appId}/resume`, '_blank');
  };

  // Save Email Settings
  const handleSaveEmailSetting = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!token) return;
    setSavingEmail(true);

    try {
      const res = await fetch('/api/settings/email', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(emailSetting),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: 'success', text: 'Candidate auto-reply settings saved successfully!' });
      } else {
        setMessage({ type: 'error', text: data.message || 'Failed to save email settings' });
      }
    } catch {
      setMessage({ type: 'error', text: 'Error connecting to server to save settings' });
    } finally {
      setSavingEmail(false);
    }
  };

  // Insert tag helper
  const handleInsertTag = (tag: string) => {
    setEmailSetting((prev) => ({
      ...prev,
      body: prev.body + ' ' + tag,
    }));
  };

  // Filtered Applications
  const filteredApps = applications.filter((app) => {
    const matchesStatus = appStatusFilter === 'All' || app.status === appStatusFilter;
    const matchesSearch =
      !appSearch ||
      app.fullName.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.email.toLowerCase().includes(appSearch.toLowerCase()) ||
      app.phone.includes(appSearch) ||
      app.jobTitle.toLowerCase().includes(appSearch.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Filtered Inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    return (
      !inquirySearch ||
      inq.name.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.company.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.selectedCompany.toLowerCase().includes(inquirySearch.toLowerCase()) ||
      inq.message.toLowerCase().includes(inquirySearch.toLowerCase())
    );
  });

  // =========================================================================
  // RENDER: LOGIN SCREEN (If not authenticated)
  // =========================================================================
  if (!token) {
    return (
      <div className="min-h-screen bg-surface-container-lowest flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-surface-container-low border border-outline-variant/30 rounded-xs shadow-xl p-8">
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-xs mb-3">
              <span className="material-symbols-outlined text-[28px]">admin_panel_settings</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-primary">THETA Controls CMS</h2>
            <p className="font-body text-xs text-on-surface-variant mt-1">
              Careers & Technical Inquiries Administration Portal
            </p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 bg-error/10 border border-error/30 rounded-xs text-error text-xs flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px]">error</span>
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block font-body text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                Admin Email / Username
              </label>
              <input
                type="text"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@thetacontrols.com"
                className="w-full px-3.5 py-2.5 bg-surface-container-lowest border border-outline-variant/30 rounded-xs font-body text-xs text-primary focus:outline-none focus:border-secondary transition-colors"
              />
            </div>

            <div>
              <label className="block font-body text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 bg-surface-container-lowest border border-outline-variant/30 rounded-xs font-body text-xs text-primary focus:outline-none focus:border-secondary transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full py-3 bg-secondary hover:bg-primary text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors shadow-xs cursor-pointer flex items-center justify-center gap-2"
            >
              {loginLoading ? (
                <span>Logging In...</span>
              ) : (
                <>
                  <span>Sign In to Admin Portal</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-outline-variant/20 text-center">
            <Link to="/" className="text-xs text-secondary hover:underline inline-flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">arrow_back</span>
              <span>Return to Public Website</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // RENDER: MAIN CMS DASHBOARD
  // =========================================================================
  return (
    <div className="min-h-screen bg-surface-container-lowest pb-20">
      {/* 1. TOP ADMIN BAR */}
      <header className="bg-primary text-white border-b border-primary/20 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary text-[24px]">tune</span>
            <div>
              <h1 className="font-display text-base font-bold tracking-tight">THETA Controls CMS</h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-block text-xs font-mono bg-white/10 px-2.5 py-1 rounded-xs border border-white/15">
              {adminUser || 'admin@thetacontrols.com'}
            </span>
            <Link
              to="/careers"
              target="_blank"
              className="text-xs text-white/80 hover:text-white px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-xs transition-colors flex items-center gap-1"
            >
              <span>View Site</span>
              <span className="material-symbols-outlined text-[14px]">open_in_new</span>
            </Link>
            <button
              onClick={handleLogout}
              className="text-xs text-white bg-error/80 hover:bg-error px-3 py-1 rounded-xs transition-colors font-bold cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Toast Notification */}
      {message && (
        <div
          className={`fixed top-20 right-4 z-50 px-4 py-2.5 rounded-xs shadow-lg text-xs font-bold flex items-center gap-2 ${
            message.type === 'success' ? 'bg-secondary text-white' : 'bg-error text-white'
          }`}
        >
          <span className="material-symbols-outlined text-[16px]">
            {message.type === 'success' ? 'check_circle' : 'error'}
          </span>
          <span>{message.text}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-frame-margin pt-6">
        
        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-outline-variant/20 pb-2 mb-6">
          <button
            onClick={() => setActiveTab('applications')}
            className={`px-4 py-2 font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'applications'
                ? 'bg-secondary text-white shadow-xs'
                : 'bg-surface-container-low text-primary hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">description</span>
            <span>Job Applications ({applications.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('jobs')}
            className={`px-4 py-2 font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'jobs'
                ? 'bg-secondary text-white shadow-xs'
                : 'bg-surface-container-low text-primary hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">work</span>
            <span>Manage Jobs ({jobs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            className={`px-4 py-2 font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'inquiries'
                ? 'bg-secondary text-white shadow-xs'
                : 'bg-surface-container-low text-primary hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">mail</span>
            <span>Contact RFQs ({inquiries.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('email_settings')}
            className={`px-4 py-2 font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center gap-2 cursor-pointer ${
              activeTab === 'email_settings'
                ? 'bg-secondary text-white shadow-xs'
                : 'bg-surface-container-low text-primary hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-[16px]">forward_to_inbox</span>
            <span>Auto-Reply Settings</span>
            <span
              className={`w-2 h-2 rounded-full ${
                emailSetting.isEnabled ? 'bg-emerald-400' : 'bg-red-400'
              }`}
              title={emailSetting.isEnabled ? 'Auto-reply active' : 'Auto-reply disabled'}
            />
          </button>
        </div>

        {/* ========================================================================= */}
        {/* TAB 1: CANDIDATE APPLICATIONS (CMS INBOX) */}
        {/* ========================================================================= */}
        {activeTab === 'applications' && (
          <div>
            {/* Filter Bar */}
            <div className="p-4 bg-surface-container-low border border-outline-variant/20 rounded-xs mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search candidate name, email, phone..."
                  value={appSearch}
                  onChange={(e) => setAppSearch(e.target.value)}
                  className="px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs text-xs font-body text-primary focus:outline-none focus:border-secondary w-full sm:w-72"
                />
                <select
                  value={appStatusFilter}
                  onChange={(e) => setAppStatusFilter(e.target.value)}
                  className="px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs text-xs font-body text-primary focus:outline-none focus:border-secondary cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Shortlisted">Shortlisted</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              <div className="text-xs text-outline font-body">
                Showing <strong>{filteredApps.length}</strong> of {applications.length} applications
              </div>
            </div>

            {/* Applications Table */}
            {filteredApps.length === 0 ? (
              <div className="p-12 text-center bg-surface-container-low border border-outline-variant/20 rounded-xs text-outline">
                <span className="material-symbols-outlined text-[36px] text-outline mb-2">folder_off</span>
                <p className="text-sm">No applications received yet. Submit a test application on the Careers page!</p>
              </div>
            ) : (
              <div className="overflow-x-auto bg-surface-container-lowest border border-outline-variant/20 rounded-xs shadow-xs">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-surface-container-low border-b border-outline-variant/20 text-[11px] font-bold text-outline uppercase tracking-wider">
                      <th className="p-3.5">Candidate</th>
                      <th className="p-3.5">Target Role</th>
                      <th className="p-3.5">Experience</th>
                      <th className="p-3.5">Current / Expected CTC</th>
                      <th className="p-3.5">Notice Period</th>
                      <th className="p-3.5">Resume</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/15 font-body">
                    {filteredApps.map((app) => (
                      <tr key={app._id} className="hover:bg-surface-container-low/50 transition-colors">
                        <td className="p-3.5">
                          <div className="font-bold text-primary">{app.fullName}</div>
                          <div className="text-[11px] text-outline flex items-center gap-2 mt-0.5">
                            <a href={`mailto:${app.email}`} className="text-secondary hover:underline">
                              {app.email}
                            </a>
                            <span>•</span>
                            <span>{app.phone}</span>
                          </div>
                        </td>
                        <td className="p-3.5">
                          <span className="px-2 py-0.5 rounded-2xs bg-primary/10 text-primary font-semibold text-[11px]">
                            {app.jobTitle}
                          </span>
                        </td>
                        <td className="p-3.5 font-semibold text-primary">{app.totalExperience || 'N/A'}</td>
                        <td className="p-3.5">
                          <div className="font-mono text-[11px]">Cur: {app.currentCtc || '-'}</div>
                          <div className="font-mono text-[11px] text-secondary font-bold">Exp: {app.expectedCtc || '-'}</div>
                        </td>
                        <td className="p-3.5">{app.noticePeriod || 'Immediate'}</td>
                        <td className="p-3.5">
                          {app.resumeFileName ? (
                            <button
                              onClick={() => handleDownloadResume(app._id, app.resumeFileName)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 bg-secondary/10 hover:bg-secondary text-secondary hover:text-white rounded-xs font-bold text-[11px] transition-colors cursor-pointer"
                              title="Download Candidate Resume"
                            >
                              <span className="material-symbols-outlined text-[14px]">download</span>
                              <span className="truncate max-w-[120px]">{app.resumeFileName}</span>
                            </button>
                          ) : (
                            <span className="text-outline text-[11px]">No file</span>
                          )}
                        </td>
                        <td className="p-3.5">
                          <select
                            value={app.status}
                            onChange={(e) => handleUpdateAppStatus(app._id, e.target.value as any)}
                            className={`px-2 py-1 rounded-xs text-[11px] font-bold border focus:outline-none cursor-pointer ${
                              app.status === 'New'
                                ? 'bg-secondary/15 text-secondary border-secondary/30'
                                : app.status === 'Shortlisted'
                                ? 'bg-green-100 text-green-800 border-green-300'
                                : app.status === 'Reviewed'
                                ? 'bg-blue-100 text-blue-800 border-blue-300'
                                : 'bg-red-100 text-red-800 border-red-300'
                            }`}
                          >
                            <option value="New">New</option>
                            <option value="Reviewed">Reviewed</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Rejected">Rejected</option>
                          </select>
                        </td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => setSelectedApp(app)}
                            className="p-1.5 text-primary hover:text-secondary cursor-pointer"
                            title="View Full Profile"
                          >
                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: MANAGE JOB POSTINGS */}
        {/* ========================================================================= */}
        {activeTab === 'jobs' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display text-lg font-bold text-primary">Job Openings Manager</h3>
                <p className="font-body text-xs text-on-surface-variant">
                  Add, edit, or archive engineering vacancies on the live Careers page.
                </p>
              </div>
              <button
                onClick={() => handleOpenJobModal()}
                className="px-4 py-2.5 bg-secondary hover:bg-primary text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                <span>Post New Job</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {jobs.map((job) => (
                <div
                  key={job.id || job._id}
                  className={`p-5 rounded-xs border transition-all ${
                    job.isActive
                      ? 'bg-surface-container-lowest border-outline-variant/25 shadow-xs'
                      : 'bg-surface-container-low border-dashed border-outline-variant/40 opacity-75'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-2xs bg-secondary/10 text-secondary border border-secondary/20 inline-block mb-1">
                        {job.field}
                      </span>
                      <h4 className="font-display text-base font-bold text-primary">{job.title}</h4>
                    </div>
                    <button
                      onClick={() => handleToggleJob(job.id || job._id!)}
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider cursor-pointer border ${
                        job.isActive
                          ? 'bg-green-100 text-green-800 border-green-300'
                          : 'bg-gray-200 text-gray-700 border-gray-400'
                      }`}
                    >
                      {job.isActive ? 'ACTIVE' : 'INACTIVE'}
                    </button>
                  </div>

                  <p className="font-body text-xs text-on-surface-variant line-clamp-2 mb-3">
                    {job.shortDescription}
                  </p>

                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    {(job.skills || []).slice(0, 4).map((s, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 bg-surface-container rounded-xs text-primary">
                        {s}
                      </span>
                    ))}
                    {(job.skills || []).length > 4 && (
                      <span className="text-[10px] text-outline">+{job.skills.length - 4} more</span>
                    )}
                  </div>

                  <div className="pt-3 border-t border-outline-variant/15 flex items-center justify-between text-xs">
                    <span className="text-outline text-[11px]">{job.experience}</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenJobModal(job)}
                        className="px-3 py-1 bg-surface-container hover:bg-surface-container-high text-primary font-bold rounded-xs transition-colors cursor-pointer text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteJob(job.id || job._id!, job.title)}
                        className="px-3 py-1 bg-error/10 hover:bg-error text-error hover:text-white font-bold rounded-xs transition-colors cursor-pointer text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: CONTACT INQUIRIES / RFQS */}
        {/* ========================================================================= */}
        {activeTab === 'inquiries' && (
          <div>
            <div className="p-4 bg-surface-container-low border border-outline-variant/20 rounded-xs mb-6 flex items-center justify-between">
              <input
                type="text"
                placeholder="Search inquiries by company, customer name, message..."
                value={inquirySearch}
                onChange={(e) => setInquirySearch(e.target.value)}
                className="px-3 py-2 bg-surface-container-lowest border border-outline-variant/30 rounded-xs text-xs font-body text-primary focus:outline-none focus:border-secondary w-full sm:w-80"
              />
              <span className="text-xs text-outline font-body">Total: {filteredInquiries.length} Inquiries</span>
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="p-12 text-center bg-surface-container-low border border-outline-variant/20 rounded-xs text-outline">
                <span className="material-symbols-outlined text-[36px] text-outline mb-2">mark_email_unread</span>
                <p className="text-sm">No contact inquiries received yet.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq._id}
                    className="p-5 bg-surface-container-lowest border border-outline-variant/20 rounded-xs shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-display text-sm font-bold text-primary">{inq.name}</span>
                        <span className="text-outline text-xs">({inq.company || 'Direct'})</span>
                        <span className="text-[10px] bg-secondary/15 text-secondary px-2 py-0.5 rounded-2xs font-bold">
                          {inq.selectedCompany}
                        </span>
                      </div>
                      <div className="text-xs text-on-surface-variant flex items-center gap-3">
                        <a href={`mailto:${inq.email}`} className="text-secondary hover:underline">
                          {inq.email}
                        </a>
                        <span>•</span>
                        <span>{inq.phone}</span>
                        <span>•</span>
                        <span className="text-outline font-mono text-[11px]">Routed to: {inq.targetEmail}</span>
                      </div>
                      <p className="text-xs font-body text-primary bg-surface-container-low p-2.5 rounded-xs border border-outline-variant/15 mt-2">
                        "{inq.message}"
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] text-outline block mb-1">
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-xs text-[10px] font-bold bg-green-100 text-green-800 border border-green-200">
                        {inq.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: CANDIDATE AUTO-REPLY EMAIL SETTINGS */}
        {/* ========================================================================= */}
        {activeTab === 'email_settings' && (
          <div className="space-y-6">
            {/* Header & Master Toggle Card */}
            <div className="p-6 bg-surface-container-low border border-outline-variant/20 rounded-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-secondary text-[22px]">mark_email_read</span>
                  <h2 className="font-display text-lg font-bold text-primary">Candidate Auto-Reply Settings</h2>
                </div>
                <p className="text-xs text-on-surface-variant max-w-2xl">
                  Manage the automated confirmation email dispatched to candidates when they submit an application on the Careers page. You can enable/disable the feature, customize the sender identity, and edit the subject & message template.
                </p>
              </div>

              {/* Master Toggle */}
              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={`px-3 py-1 text-xs font-bold rounded-xs flex items-center gap-1.5 ${
                    emailSetting.isEnabled
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-red-100 text-red-800 border border-red-300'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
                  <span>{emailSetting.isEnabled ? 'Auto-Reply: ENABLED' : 'Auto-Reply: DISABLED'}</span>
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setEmailSetting((prev) => ({ ...prev, isEnabled: !prev.isEnabled }))
                  }
                  className={`px-4 py-2 text-xs font-bold rounded-xs cursor-pointer transition-colors shadow-xs ${
                    emailSetting.isEnabled
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  {emailSetting.isEnabled ? 'Disable Auto-Reply' : 'Enable Auto-Reply'}
                </button>
              </div>
            </div>

            {/* Two-Column Editor & Preview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Left Column: Settings & Content Editor (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* 1. Sender Details Card */}
                <div className="p-6 bg-surface-container-lowest border border-outline-variant/20 rounded-xs shadow-xs space-y-4">
                  <h3 className="font-display text-sm font-bold text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-secondary">badge</span>
                    <span>Sender & Mailbox Identity</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                        Sender Display Name *
                      </label>
                      <input
                        type="text"
                        value={emailSetting.senderName}
                        onChange={(e) =>
                          setEmailSetting({ ...emailSetting, senderName: e.target.value })
                        }
                        placeholder="e.g. THETA HR Department"
                        className="w-full px-3.5 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xs text-xs font-body text-primary focus:outline-none focus:border-secondary"
                      />
                      <span className="text-[10px] text-outline mt-1 block">
                        Visible as the email sender in the candidate's inbox.
                      </span>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                        HR Reply-To Email *
                      </label>
                      <input
                        type="email"
                        value={emailSetting.replyTo}
                        onChange={(e) =>
                          setEmailSetting({ ...emailSetting, replyTo: e.target.value })
                        }
                        placeholder="e.g. careers@thetacontrols.com"
                        className="w-full px-3.5 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xs text-xs font-body text-primary focus:outline-none focus:border-secondary"
                      />
                      <span className="text-[10px] text-outline mt-1 block">
                        When candidate hits "Reply", it routes straight here.
                      </span>
                    </div>
                  </div>

                  <div className="p-3 bg-surface-container-low border border-outline-variant/15 rounded-xs text-[11px] text-on-surface-variant flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[16px] shrink-0 mt-0.5">verified</span>
                    <span>
                      Dispatched securely via verified One.com SMTP infrastructure (<code>noreply@thetacontrols.com</code>).
                    </span>
                  </div>
                </div>

                {/* 2. Email Subject & Body Editor Card */}
                <div className="p-6 bg-surface-container-lowest border border-outline-variant/20 rounded-xs shadow-xs space-y-4">
                  <h3 className="font-display text-sm font-bold text-primary flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-secondary">edit_note</span>
                    <span>Email Content Template</span>
                  </h3>

                  <div>
                    <label className="block text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                      Email Subject Line *
                    </label>
                    <input
                      type="text"
                      value={emailSetting.subject}
                      onChange={(e) =>
                        setEmailSetting({ ...emailSetting, subject: e.target.value })
                      }
                      placeholder="Application Received - {job_title} | THETA Controls"
                      className="w-full px-3.5 py-2.5 bg-surface-container-low border border-outline-variant/30 rounded-xs text-xs font-body text-primary focus:outline-none focus:border-secondary"
                    />
                  </div>

                  {/* Insert Dynamic Tag Helper Buttons */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="text-[11px] font-bold text-outline uppercase tracking-wider">
                        Message Body *
                      </label>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-outline">Insert Dynamic Tag:</span>
                        <button
                          type="button"
                          onClick={() => handleInsertTag('{candidate_name}')}
                          className="px-2 py-0.5 bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-2xs font-mono text-[10px] font-bold cursor-pointer transition-colors"
                          title="Candidate's full name"
                        >
                          + {'{candidate_name}'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleInsertTag('{job_title}')}
                          className="px-2 py-0.5 bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-2xs font-mono text-[10px] font-bold cursor-pointer transition-colors"
                          title="Job opening title"
                        >
                          + {'{job_title}'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleInsertTag('{company_name}')}
                          className="px-2 py-0.5 bg-secondary/10 hover:bg-secondary/20 text-secondary rounded-2xs font-mono text-[10px] font-bold cursor-pointer transition-colors"
                          title="Company brand name"
                        >
                          + {'{company_name}'}
                        </button>
                      </div>
                    </div>

                    <textarea
                      rows={10}
                      value={emailSetting.body}
                      onChange={(e) =>
                        setEmailSetting({ ...emailSetting, body: e.target.value })
                      }
                      className="w-full p-3.5 bg-surface-container-low border border-outline-variant/30 rounded-xs font-mono text-xs text-primary leading-relaxed focus:outline-none focus:border-secondary"
                      placeholder="Dear {candidate_name},&#10;&#10;Thank you for your interest..."
                    />
                  </div>

                  {/* Action Bar */}
                  <div className="pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setEmailSetting({
                          isEnabled: true,
                          senderName: 'THETA HR Department',
                          replyTo: 'careers@thetacontrols.com',
                          subject: 'Application Received - {job_title} | THETA Controls',
                          body: 'Dear {candidate_name},\n\nThank you for your interest in joining THETA Controls & Systems. We have safely received your profile and resume for the role of {job_title}.\n\nOur talent acquisition team will review your qualifications against our engineering benchmarks. If shortlisted, we will reach out to you directly to schedule an interview.\n\nBest regards,\nTHETA Controls HR Team\nPune, India',
                        })
                      }
                      className="px-3 py-2 text-xs text-outline hover:text-primary transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-[16px]">restart_alt</span>
                      <span>Reset to Default</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSaveEmailSetting()}
                      disabled={savingEmail}
                      className="px-6 py-2.5 bg-secondary hover:bg-primary text-white font-body text-xs font-bold uppercase tracking-wider rounded-xs transition-colors shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {savingEmail ? (
                        <span>Saving Changes...</span>
                      ) : (
                        <>
                          <span className="material-symbols-outlined text-[16px]">save</span>
                          <span>Save Email Settings</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>

              {/* Right Column: Live Email Client Preview (5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="sticky top-20">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display text-xs font-bold text-outline uppercase tracking-wider flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]">visibility</span>
                      <span>Live Candidate Inbox Preview</span>
                    </h3>
                    <span className="text-[10px] text-outline font-mono">Sample Rendering</span>
                  </div>

                  {/* Mock Mail App Frame */}
                  <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-xs shadow-md overflow-hidden text-xs font-body">
                    
                    {/* Simulated Mail Client Header */}
                    <div className="bg-surface-container-low p-4 border-b border-outline-variant/20 space-y-2">
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-outline w-16 shrink-0">From:</span>
                        <span className="text-primary font-medium">
                          <strong>{emailSetting.senderName || 'THETA HR Department'}</strong> &lt;noreply@thetacontrols.com&gt;
                        </span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-outline w-16 shrink-0">Reply-To:</span>
                        <span className="text-secondary font-mono text-[11px]">{emailSetting.replyTo || 'careers@thetacontrols.com'}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-outline w-16 shrink-0">To:</span>
                        <span className="text-on-surface-variant font-mono text-[11px]">rahul.sharma@example.com</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-outline w-16 shrink-0">Subject:</span>
                        <span className="text-primary font-bold">
                          {emailSetting.subject
                            .replace(/{job_title}/gi, 'Senior Automation Engineer')
                            .replace(/{candidate_name}/gi, 'Rahul Sharma')
                            .replace(/{company_name}/gi, 'THETA Controls & Systems')}
                        </span>
                      </div>
                    </div>

                    {/* Email Card Body (Simulated HTML Email) */}
                    <div className="p-5 bg-white">
                      
                      {/* Email Header Banner */}
                      <div className="bg-[#002244] text-white p-4 rounded-xs mb-4">
                        <div className="flex items-center justify-between">
                          <span className="font-display font-bold text-sm tracking-wide">THETA Controls & Systems</span>
                          <span className="text-[10px] text-[#a0c0e0] uppercase tracking-wider">Careers</span>
                        </div>
                        <h4 className="font-display font-bold text-base mt-2 text-white">
                          Application Received: Senior Automation Engineer
                        </h4>
                      </div>

                      {/* Rendered Body Text */}
                      <div className="space-y-3 text-slate-700 leading-relaxed text-xs">
                        {emailSetting.body
                          .replace(/{candidate_name}/gi, 'Rahul Sharma')
                          .replace(/{job_title}/gi, 'Senior Automation Engineer')
                          .replace(/{company_name}/gi, 'THETA Controls & Systems')
                          .split('\n\n')
                          .map((paragraph, idx) => (
                            <p key={idx} className="whitespace-pre-line">
                              {paragraph}
                            </p>
                          ))}
                      </div>

                      {/* Rendered Email Footer */}
                      <div className="mt-6 pt-4 border-t border-slate-200 text-center text-[10px] text-slate-500">
                        This is an automated confirmation from THETA Controls Talent Acquisition Team. Direct inquiries to{' '}
                        <span className="text-secondary font-mono">{emailSetting.replyTo}</span>.
                      </div>
                    </div>

                    {/* Status Notice */}
                    {!emailSetting.isEnabled && (
                      <div className="bg-red-500 text-white p-2.5 text-center text-[11px] font-bold">
                        ⚠️ Auto-Reply is currently DISABLED. Applicants will NOT receive this email until enabled.
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>

      {/* ========================================================================= */}
      {/* MODAL: CREATE / EDIT JOB */}
      {/* ========================================================================= */}
      {isJobModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest max-w-xl w-full max-h-[92vh] rounded-xs shadow-2xl border border-outline-variant/30 flex flex-col overflow-hidden">
            <div className="p-5 bg-surface border-b border-outline-variant/15 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-primary">
                {editingJob ? `Edit Job: ${editingJob.title}` : 'Post New Engineering Vacancy'}
              </h3>
              <button
                onClick={() => setIsJobModalOpen(false)}
                className="text-outline hover:text-primary cursor-pointer p-1"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveJob} className="p-6 overflow-y-auto space-y-4 text-xs font-body">
              <div>
                <label className="block font-bold text-outline uppercase tracking-wider mb-1">Job Title *</label>
                <input
                  type="text"
                  required
                  value={jobFormData.title}
                  onChange={(e) => setJobFormData({ ...jobFormData, title: e.target.value })}
                  placeholder="e.g. Senior Embedded Firmware Engineer"
                  className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-outline uppercase tracking-wider mb-1">Field / Department *</label>
                  <input
                    type="text"
                    required
                    value={jobFormData.field}
                    onChange={(e) => setJobFormData({ ...jobFormData, field: e.target.value })}
                    placeholder="e.g. Industrial Automation & PLC"
                    className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                  />
                </div>
                <div>
                  <label className="block font-bold text-outline uppercase tracking-wider mb-1">Experience Required *</label>
                  <input
                    type="text"
                    required
                    value={jobFormData.experience}
                    onChange={(e) => setJobFormData({ ...jobFormData, experience: e.target.value })}
                    placeholder="e.g. 3–5 Years Experience"
                    className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-outline uppercase tracking-wider mb-1">Facility Location</label>
                  <input
                    type="text"
                    value={jobFormData.location}
                    onChange={(e) => setJobFormData({ ...jobFormData, location: e.target.value })}
                    placeholder="Electronic Estate, Pune"
                    className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                  />
                </div>
                <div>
                  <label className="block font-bold text-outline uppercase tracking-wider mb-1">Preferred Gender</label>
                  <input
                    type="text"
                    value={jobFormData.preferredGender}
                    onChange={(e) => setJobFormData({ ...jobFormData, preferredGender: e.target.value })}
                    placeholder="Any / Equal Opportunity"
                    className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-outline uppercase tracking-wider mb-1">Short Description (Card preview) *</label>
                <textarea
                  rows={2}
                  required
                  value={jobFormData.shortDescription}
                  onChange={(e) => setJobFormData({ ...jobFormData, shortDescription: e.target.value })}
                  placeholder="Summary shown on the main card..."
                  className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label className="block font-bold text-outline uppercase tracking-wider mb-1">
                  Full Role Details (One paragraph per line)
                </label>
                <textarea
                  rows={3}
                  value={jobFormData.fullDescriptionText}
                  onChange={(e) => setJobFormData({ ...jobFormData, fullDescriptionText: e.target.value })}
                  placeholder="Detailed context shown in modal..."
                  className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label className="block font-bold text-outline uppercase tracking-wider mb-1">
                  Key Responsibilities (One item per line)
                </label>
                <textarea
                  rows={3}
                  value={jobFormData.responsibilitiesText}
                  onChange={(e) => setJobFormData({ ...jobFormData, responsibilitiesText: e.target.value })}
                  placeholder="Design PLC programs&#10;Lead FAT/SAT on customer sites..."
                  className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                />
              </div>

              <div>
                <label className="block font-bold text-outline uppercase tracking-wider mb-1">
                  Skills (Comma-separated)
                </label>
                <input
                  type="text"
                  value={jobFormData.skillsText}
                  onChange={(e) => setJobFormData({ ...jobFormData, skillsText: e.target.value })}
                  placeholder="Siemens TIA Portal, Rockwell PLC, SCADA, Modbus"
                  className="w-full px-3 py-2 bg-surface-container-low border border-outline-variant/30 rounded-xs text-primary focus:outline-none focus:border-secondary"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isActiveToggle"
                  checked={jobFormData.isActive}
                  onChange={(e) => setJobFormData({ ...jobFormData, isActive: e.target.checked })}
                  className="w-4 h-4 text-secondary rounded cursor-pointer"
                />
                <label htmlFor="isActiveToggle" className="font-bold text-primary cursor-pointer">
                  Publish Job as Active on Careers Page
                </label>
              </div>

              <div className="pt-4 border-t border-outline-variant/15 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsJobModalOpen(false)}
                  className="px-4 py-2 border border-outline-variant/30 text-outline hover:text-primary rounded-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-secondary hover:bg-primary text-white font-bold uppercase tracking-wider rounded-xs transition-colors shadow-xs cursor-pointer"
                >
                  {editingJob ? 'Update Job' : 'Publish Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL: VIEW APPLICATION DETAILS */}
      {/* ========================================================================= */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest max-w-lg w-full rounded-xs shadow-2xl border border-outline-variant/30 p-6 overflow-hidden">
            <div className="flex items-start justify-between border-b border-outline-variant/15 pb-4 mb-4">
              <div>
                <span className="text-[10px] bg-secondary/15 text-secondary px-2 py-0.5 rounded-2xs font-bold uppercase">
                  {selectedApp.jobTitle}
                </span>
                <h3 className="font-display text-lg font-bold text-primary mt-1">{selectedApp.fullName}</h3>
                <p className="text-xs text-outline">{selectedApp.email} • {selectedApp.phone}</p>
              </div>
              <button onClick={() => setSelectedApp(null)} className="text-outline hover:text-primary cursor-pointer">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="space-y-2.5 text-xs font-body mb-6">
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-outline">Total Experience:</span>
                <span className="font-semibold text-primary">{selectedApp.totalExperience}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-outline">Current CTC:</span>
                <span className="font-semibold text-primary">{selectedApp.currentCtc || 'Not Disclosed'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-outline">Expected CTC:</span>
                <span className="font-semibold text-secondary">{selectedApp.expectedCtc || 'Not Disclosed'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-outline">Notice Period:</span>
                <span className="font-semibold text-primary">{selectedApp.noticePeriod || 'Immediate'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-outline">LinkedIn:</span>
                <span>
                  {selectedApp.linkedin ? (
                    <a href={selectedApp.linkedin} target="_blank" rel="noreferrer" className="text-secondary hover:underline">
                      View Profile
                    </a>
                  ) : (
                    'None'
                  )}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-outline-variant/10">
                <span className="text-outline">Applied On:</span>
                <span className="text-primary">{new Date(selectedApp.createdAt).toLocaleString()}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              {selectedApp.resumeFileName && (
                <button
                  onClick={() => handleDownloadResume(selectedApp._id, selectedApp.resumeFileName)}
                  className="px-4 py-2 bg-secondary text-white font-bold rounded-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <span className="material-symbols-outlined text-[16px]">download</span>
                  <span>Download Resume ({selectedApp.resumeFileName})</span>
                </button>
              )}
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2 bg-surface-container text-primary font-bold rounded-xs ml-auto cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminCMS;
