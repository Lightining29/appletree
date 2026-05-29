import React, { useState, useEffect } from 'react';
import API_BASE_URL from '../config';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { LayoutDashboard, FileText, Send, Mail, Briefcase, PlusCircle, RefreshCw, Check, Trash2, Clock } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ jobs: 0, applications: 0, inquiries: 0 });
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [actionStatus, setActionStatus] = useState({ type: null, message: '' });

  // Post job form state
  const [jobForm, setJobForm] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    description: ''
  });

  const navigate = useNavigate();

  useEffect(() => {
    // Auth Check
    const storedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');

    if (!storedUser || !token) {
      navigate('/login');
      return;
    }

    const parsedUser = JSON.parse(storedUser);
    if (parsedUser.role !== 'admin') {
      navigate('/'); // Not an admin
      return;
    }

    setUser(parsedUser);
    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    setLoading(true);
    const token = localStorage.getItem('token');
    const headers = { 'Authorization': `Bearer ${token}` };

    try {
      // 1. Fetch jobs
      const jobsRes = await fetch(`${API_BASE_URL}/api/jobs`);
      const jobsData = await jobsRes.json();
      const fetchedJobs = jobsData.data || [];
      setJobs(fetchedJobs);

      // 2. Fetch applications
      const appsRes = await fetch(`${API_BASE_URL}/api/careers`, { headers });
      const appsData = await appsRes.json();
      const fetchedApps = appsData.data || [];
      setApplications(fetchedApps);

      // 3. Fetch inquiries
      const inqsRes = await fetch(`${API_BASE_URL}/api/contacts`, { headers });
      const inqsData = await inqsRes.json();
      const fetchedInqs = inqsData.data || [];
      setInquiries(fetchedInqs);

      // Update Stats
      setStats({
        jobs: fetchedJobs.length,
        applications: fetchedApps.length,
        inquiries: fetchedInqs.length
      });
    } catch (err) {
      console.error('Error fetching dashboard statistics:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePostJob = async (e) => {
    e.preventDefault();
    setActionStatus({ type: null, message: '' });
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`${API_BASE_URL}/api/jobs`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(jobForm)
      });

      const data = await response.json();
      if (data.success) {
        setActionStatus({ type: 'success', message: 'Job posting published successfully!' });
        setJobForm({ title: '', department: '', location: '', type: 'Full-time', description: '' });
        fetchData(); // reload
      } else {
        setActionStatus({ type: 'error', message: data.error || 'Failed to publish job listing.' });
      }
    } catch (err) {
      setActionStatus({ type: 'error', message: 'Error communicating with server.' });
    }
  };

  const handleUpdateStatus = async (type, id, newStatus) => {
    const token = localStorage.getItem('token');
    const endpoint = type === 'application' ? 'careers' : 'contacts';

    try {
      const response = await fetch(`${API_BASE_URL}/api/${endpoint}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      const data = await response.json();
      if (data.success) {
        fetchData(); // refresh data
      }
    } catch (err) {
      console.error(`Error updating ${type} status:`, err);
    }
  };

  const handleDeleteItem = async (type, id) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;
    const token = localStorage.getItem('token');
    const endpoint = type === 'application' ? 'careers' : 'contacts';

    try {
      const response = await fetch(`${API_BASE_URL}/api/${endpoint}/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const data = await response.json();
      if (data.success) {
        fetchData(); // refresh
      }
    } catch (err) {
      console.error(`Error deleting ${type}:`, err);
    }
  };

  if (!user || loading) {
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: 'var(--bg-primary)' }}>
        <h2 className="text-gradient">Initializing Studio Dashboard...</h2>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="dashboard-page animate-fade-in-up">
        <div className="dashboard-container container">
          {/* Sidebar */}
          <div className="dashboard-sidebar glass">
            <div className="sidebar-profile">
              <div className="profile-avatar">AD</div>
              <h3>{user.name}</h3>
              <span className="profile-role">Administrator</span>
            </div>
            
            <ul className="sidebar-menu">
              <li>
                <button className={activeTab === 'overview' ? 'active' : ''} onClick={() => setActiveTab('overview')}>
                  <LayoutDashboard size={18} />
                  <span>Overview</span>
                </button>
              </li>
              <li>
                <button className={activeTab === 'post-job' ? 'active' : ''} onClick={() => setActiveTab('post-job')}>
                  <PlusCircle size={18} />
                  <span>Post a Job</span>
                </button>
              </li>
              <li>
                <button className={activeTab === 'applications' ? 'active' : ''} onClick={() => setActiveTab('applications')}>
                  <FileText size={18} />
                  <span>Applications ({stats.applications})</span>
                </button>
              </li>
              <li>
                <button className={activeTab === 'inquiries' ? 'active' : ''} onClick={() => setActiveTab('inquiries')}>
                  <Mail size={18} />
                  <span>Inquiries ({stats.inquiries})</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Main Content */}
          <div className="dashboard-content glass">
            {activeTab === 'overview' && (
              <div className="tab-panel">
                <h2>Studio Analytics Overview</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Real-time telemetry and management controls.</p>

                <div className="stats-grid">
                  <div className="stat-box">
                    <Briefcase className="stat-icon" size={28} />
                    <div>
                      <h3>{stats.jobs}</h3>
                      <p>Open Positions</p>
                    </div>
                  </div>
                  <div className="stat-box">
                    <FileText className="stat-icon" size={28} />
                    <div>
                      <h3>{stats.applications}</h3>
                      <p>Job Applications</p>
                    </div>
                  </div>
                  <div className="stat-box">
                    <Mail className="stat-icon" size={28} />
                    <div>
                      <h3>{stats.inquiries}</h3>
                      <p>Client Inquiries</p>
                    </div>
                  </div>
                </div>

                <div className="overview-recent">
                  <div className="recent-header">
                    <h3>Server Connection Mode</h3>
                    <button className="btn-outline" onClick={fetchData} style={{ padding: '0.4rem 1rem', fontSize: '0.8rem' }}>
                      <RefreshCw size={12} style={{ marginRight: '6px' }} />
                      Sync
                    </button>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
                    <div className="tech-badge">ENV: Development</div>
                    <div className="tech-badge">MERN Stack Active</div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'post-job' && (
              <div className="tab-panel">
                <h2>Post a New Job Listing</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Add job roles to populate on the careers listing board.</p>

                {actionStatus.type && (
                  <div className={`form-status ${actionStatus.type}`}>
                    <span>{actionStatus.message}</span>
                  </div>
                )}

                <form onSubmit={handlePostJob} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="title">Job Title</label>
                    <input
                      type="text"
                      id="title"
                      className="form-input"
                      value={jobForm.title}
                      onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                      required
                      placeholder="E.g., Mid-Level Node.js Architect"
                    />
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="department">Department</label>
                      <input
                        type="text"
                        id="department"
                        className="form-input"
                        value={jobForm.department}
                        onChange={(e) => setJobForm({ ...jobForm, department: e.target.value })}
                        required
                        placeholder="E.g., Engineering, Design"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="location">Location</label>
                      <input
                        type="text"
                        id="location"
                        className="form-input"
                        value={jobForm.location}
                        onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                        required
                        placeholder="E.g., Remote, San Francisco"
                      />
                    </div>
                  </div>

                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="type">Employment Type</label>
                      <select
                        id="type"
                        className="form-input"
                        value={jobForm.type}
                        onChange={(e) => setJobForm({ ...jobForm, type: e.target.value })}
                        style={{ background: '#0e0e0e', color: 'white' }}
                      >
                        <option value="Full-time">Full-time</option>
                        <option value="Part-time">Part-time</option>
                        <option value="Contract">Contract</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="description">Job Description</label>
                    <textarea
                      id="description"
                      className="form-textarea"
                      value={jobForm.description}
                      onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                      required
                      placeholder="Detail roles, technical requirements, and core projects details..."
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: 'fit-content', padding: '0.85rem 2.5rem' }}>
                    Publish Position
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'applications' && (
              <div className="tab-panel">
                <h2>Job Applications</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Review candidates who applied for job listings.</p>

                {applications.length === 0 ? (
                  <div className="empty-panel">No applications received yet.</div>
                ) : (
                  <div className="table-responsive">
                    <table className="dash-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Candidate</th>
                          <th>Role</th>
                          <th>Resume Summary</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applications.map((app) => (
                          <tr key={app._id}>
                            <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                            <td>
                              <div style={{ fontWeight: '600' }}>{app.name}</div>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{app.email}</div>
                              {app.portfolioUrl && (
                                <a href={app.portfolioUrl} target="_blank" rel="noreferrer" className="text-gradient" style={{ fontSize: '0.8rem' }}>
                                  Portfolio
                                </a>
                              )}
                            </td>
                            <td><span className="table-role-badge">{app.role}</span></td>
                            <td>
                              <div className="table-resume-text" title={app.resumeText}>
                                {app.resumeText.substring(0, 80)}...
                              </div>
                              {app.coverLetter && (
                                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                  <strong>Cover Letter:</strong> {app.coverLetter.substring(0, 60)}...
                                </div>
                              )}
                            </td>
                            <td>
                              <span className={`status-badge ${app.status?.toLowerCase() || 'pending'}`}>
                                {app.status || 'Pending'}
                              </span>
                            </td>
                            <td>
                              <div className="action-buttons">
                                <button className="act-btn review-btn" title="Mark Reviewed" onClick={() => handleUpdateStatus('application', app._id, 'Reviewed')}>
                                  <Clock size={14} />
                                </button>
                                <button className="act-btn accept-btn" title="Accept Candidate" onClick={() => handleUpdateStatus('application', app._id, 'Accepted')}>
                                  <Check size={14} />
                                </button>
                                <button className="act-btn delete-btn" title="Delete" onClick={() => handleDeleteItem('application', app._id)}>
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'inquiries' && (
              <div className="tab-panel">
                <h2>Client Inquiries</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Review submissions from the Contact form.</p>

                {inquiries.length === 0 ? (
                  <div className="empty-panel">No inquiries received yet.</div>
                ) : (
                  <div className="table-responsive">
                    <table className="dash-table">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>Inquirer</th>
                          <th>Subject</th>
                          <th>Message</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inquiries.map((inq) => (
                          <tr key={inq._id}>
                            <td>{new Date(inq.createdAt).toLocaleDateString()}</td>
                            <td>
                              <div style={{ fontWeight: '600' }}>{inq.name}</div>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{inq.email}</div>
                            </td>
                            <td style={{ fontWeight: '500' }}>{inq.subject}</td>
                            <td>
                              <div className="table-resume-text" title={inq.message}>
                                {inq.message}
                              </div>
                            </td>
                            <td>
                              <span className={`status-badge ${inq.status?.toLowerCase() || 'pending'}`}>
                                {inq.status || 'Pending'}
                              </span>
                            </td>
                            <td>
                              <div className="action-buttons">
                                <button className="act-btn review-btn" title="Mark Reviewed" onClick={() => handleUpdateStatus('inquiry', inq._id, 'Reviewed')}>
                                  <Clock size={14} />
                                </button>
                                <button className="act-btn delete-btn" title="Delete" onClick={() => handleDeleteItem('inquiry', inq._id)}>
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;
