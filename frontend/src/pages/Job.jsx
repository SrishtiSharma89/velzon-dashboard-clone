
import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import {
  BriefcaseBusiness,
  Users,
  FileText,
  UserCheck,
  UserX,
  Search,
  MapPin,
  Star,
  Download,
  ArrowUpRight,
  Clock,
  Building2,
  CalendarDays
} from 'lucide-react';
import './Job.css';

const statistics = [
  { title: 'Total Jobs', value: '2,345', change: '+12.5%', icon: BriefcaseBusiness, color: 'blue' },
  { title: 'Apply Jobs', value: '1,245', change: '+8.2%', icon: FileText, color: 'green' },
  { title: 'New Jobs', value: '356', change: '+4.7%', icon: BriefcaseBusiness, color: 'purple' },
  { title: 'Interview', value: '125', change: '+2.3%', icon: Users, color: 'orange' },
  { title: 'Hired', value: '78', change: '+6.8%', icon: UserCheck, color: 'teal' },
  { title: 'Rejected', value: '42', change: '-1.2%', icon: UserX, color: 'red' }
];

const applicationData = [
  { month: 'Jan', applications: 45, interviews: 25 },
  { month: 'Feb', applications: 65, interviews: 35 },
  { month: 'Mar', applications: 52, interviews: 28 },
  { month: 'Apr', applications: 80, interviews: 42 },
  { month: 'May', applications: 68, interviews: 38 },
  { month: 'Jun', applications: 95, interviews: 55 },
  { month: 'Jul', applications: 75, interviews: 40 },
  { month: 'Aug', applications: 110, interviews: 65 },
  { month: 'Sep', applications: 90, interviews: 50 },
  { month: 'Oct', applications: 125, interviews: 72 },
  { month: 'Nov', applications: 105, interviews: 60 },
  { month: 'Dec', applications: 140, interviews: 82 }
];

const companies = [
  { name: 'Themesbrand', category: 'IT & Software', location: 'United States', jobs: 24, rating: '4.8', initials: 'TB', color: 'blue' },
  { name: 'Webflow', category: 'Design & Creative', location: 'San Francisco', jobs: 18, rating: '4.6', initials: 'W', color: 'purple' },
  { name: 'Dribbble', category: 'Design Agency', location: 'New York', jobs: 12, rating: '4.7', initials: 'D', color: 'pink' },
  { name: 'Slack', category: 'Technology', location: 'California', jobs: 32, rating: '4.9', initials: 'S', color: 'green' }
];

const candidates = [
  { name: 'Anna Adame', role: 'UI/UX Designer', location: 'California', experience: '3 Years', initials: 'AA' },
  { name: 'Michael Morris', role: 'Frontend Developer', location: 'New York', experience: '5 Years', initials: 'MM' },
  { name: 'Nancy Martino', role: 'Product Designer', location: 'London', experience: '4 Years', initials: 'NM' },
  { name: 'Thomas Taylor', role: 'Backend Developer', location: 'Canada', experience: '6 Years', initials: 'TT' }
];

const jobs = [
  { title: 'UI/UX Designer', company: 'Themesbrand', location: 'Remote', type: 'Full Time', salary: '$25k - $35k' },
  { title: 'React Developer', company: 'Webflow', location: 'New York', type: 'Full Time', salary: '$40k - $55k' },
  { title: 'Product Manager', company: 'Dribbble', location: 'London', type: 'Part Time', salary: '$30k - $45k' },
  { title: 'Python Developer', company: 'Slack', location: 'Remote', type: 'Full Time', salary: '$45k - $60k' }
];

const applicants = [
  { name: 'Alex Smith', role: 'UI/UX Designer', date: '12 Dec, 2026', type: 'Full Time', location: 'California', rating: 4.5, status: 'Approved', initials: 'AS' },
  { name: 'Olivia Brown', role: 'Frontend Developer', date: '10 Dec, 2026', type: 'Full Time', location: 'New York', rating: 4.8, status: 'Pending', initials: 'OB' },
  { name: 'James Wilson', role: 'Backend Developer', date: '08 Dec, 2026', type: 'Remote', location: 'London', rating: 4.2, status: 'Approved', initials: 'JW' },
  { name: 'Sophia Davis', role: 'Product Designer', date: '05 Dec, 2026', type: 'Part Time', location: 'Canada', rating: 4.6, status: 'Rejected', initials: 'SD' },
  { name: 'Daniel Miller', role: 'React Developer', date: '02 Dec, 2026', type: 'Full Time', location: 'Australia', rating: 4.7, status: 'Pending', initials: 'DM' }
];

function Job() {
  const [period, setPeriod] = useState('All');
  const [candidateSearch, setCandidateSearch] = useState('');
  const [applicantSearch, setApplicantSearch] = useState('');
  const [jobSearch, setJobSearch] = useState('');
  const [applicantStatus, setApplicantStatus] = useState('All');

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) =>
      `${candidate.name} ${candidate.role} ${candidate.location}`
        .toLowerCase()
        .includes(candidateSearch.toLowerCase())
    );
  }, [candidateSearch]);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) =>
      `${job.title} ${job.company} ${job.location}`
        .toLowerCase()
        .includes(jobSearch.toLowerCase())
    );
  }, [jobSearch]);

  const filteredApplicants = useMemo(() => {
    return applicants.filter((applicant) => {
      const matchesSearch = `${applicant.name} ${applicant.role} ${applicant.location}`
        .toLowerCase()
        .includes(applicantSearch.toLowerCase());

      const matchesStatus =
        applicantStatus === 'All' || applicant.status === applicantStatus;

      return matchesSearch && matchesStatus;
    });
  }, [applicantSearch, applicantStatus]);

  const exportApplicants = () => {
    const headers = ['Name', 'Role', 'Date', 'Type', 'Location', 'Rating', 'Status'];
    const rows = filteredApplicants.map((person) => [
      person.name,
      person.role,
      person.date,
      person.type,
      person.location,
      person.rating,
      person.status
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'job-applicants.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="job-dashboard">
      <div className="job-page-heading">
        <div>
          <h2>Job Dashboard</h2>
          <p>Welcome back! Here's what's happening with your jobs today.</p>
        </div>
        <button className="job-primary-button">
          <BriefcaseBusiness size={16} />
          Post a Job
        </button>
      </div>

      {/* Statistics */}
      <div className="job-stats-grid">
        {statistics.map((item) => {
          const Icon = item.icon;
          return (
            <div className="job-stat-card" key={item.title}>
              <div className="job-stat-top">
                <span>{item.title}</span>
                <div className={`job-stat-icon ${item.color}`}>
                  <Icon size={19} />
                </div>
              </div>
              <h3>{item.value}</h3>
              <div className="job-stat-bottom">
                <span className={item.change.startsWith('-') ? 'negative' : 'positive'}>
                  {item.change}
                </span>
                <span>vs. previous month</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Featured Companies */}
      <section className="job-section">
        <div className="job-section-heading">
          <div>
            <h3>Featured Companies</h3>
            <p>Discover companies hiring right now</p>
          </div>
          <button className="job-text-button">View All <ArrowUpRight size={15} /></button>
        </div>

        <div className="job-company-grid">
          {companies.map((company) => (
            <div className="job-company-card" key={company.name}>
              <div className={`job-company-logo ${company.color}`}>
                {company.initials}
              </div>
              <h4>{company.name}</h4>
              <p>{company.category}</p>
              <div className="job-company-location">
                <MapPin size={14} /> {company.location}
              </div>
              <div className="job-company-footer">
                <span><Star size={14} fill="currentColor" /> {company.rating}</span>
                <strong>{company.jobs} Open Jobs</strong>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Applications Statistic */}
      <div className="job-middle-grid">
        <section className="job-panel job-chart-panel">
          <div className="job-section-heading">
            <div>
              <h3>Applications Statistic</h3>
              <p>Application and interview overview</p>
            </div>
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option value="All">All</option>
              <option value="1M">1 Month</option>
              <option value="6M">6 Months</option>
              <option value="1Y">1 Year</option>
            </select>
          </div>

          <div className="job-chart-legend">
            <span><i className="application-dot" /> Applications</span>
            <span><i className="interview-dot" /> Interviews</span>
          </div>

          <div className="job-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={applicationData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="applications" fill="#405189" radius={[4, 4, 0, 0]} />
                <Bar dataKey="interviews" fill="#0ab39c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Popular Candidates */}
        <section className="job-panel">
          <div className="job-section-heading">
            <div>
              <h3>Popular Candidates</h3>
              <p>Top candidates this month</p>
            </div>
            <button className="job-icon-button"><Users size={17} /></button>
          </div>

          <div className="job-search-box">
            <Search size={16} />
            <input
              value={candidateSearch}
              onChange={(e) => setCandidateSearch(e.target.value)}
              placeholder="Search candidates..."
            />
          </div>

          <div className="job-candidate-list">
            {filteredCandidates.map((candidate) => (
              <div className="job-candidate" key={candidate.name}>
                <div className="job-avatar">{candidate.initials}</div>
                <div className="job-candidate-info">
                  <strong>{candidate.name}</strong>
                  <span>{candidate.role}</span>
                  <small><MapPin size={12} /> {candidate.location} · {candidate.experience}</small>
                </div>
                <button className="job-view-button">View</button>
              </div>
            ))}
            {filteredCandidates.length === 0 && <p className="job-empty">No candidates found.</p>}
          </div>
        </section>
      </div>

      {/* Recommended Jobs */}
      <section className="job-section">
        <div className="job-section-heading">
          <div>
            <h3>Recommended Jobs</h3>
            <p>Explore opportunities that may interest you</p>
          </div>
          <div className="job-search-box job-recommended-search">
            <Search size={16} />
            <input
              value={jobSearch}
              onChange={(e) => setJobSearch(e.target.value)}
              placeholder="Search jobs..."
            />
          </div>
        </div>

        <div className="job-recommend-grid">
          {filteredJobs.map((job) => (
            <div className="job-recommend-card" key={job.title}>
              <div className="job-recommend-top">
                <div className="job-recommend-icon"><Building2 size={20} /></div>
                <span className="job-type">{job.type}</span>
              </div>
              <h4>{job.title}</h4>
              <p>{job.company}</p>
              <div className="job-recommend-meta">
                <span><MapPin size={13} /> {job.location}</span>
                <strong>{job.salary}</strong>
              </div>
              <button className="job-apply-button">View Job <ArrowUpRight size={14} /></button>
            </div>
          ))}
          {filteredJobs.length === 0 && <p className="job-empty">No matching jobs found.</p>}
        </div>
      </section>

      {/* Recent Applicants */}
      <section className="job-section">
        <div className="job-section-heading">
          <div>
            <h3>Recent Applicants</h3>
            <p>Review and manage recent job applications</p>
          </div>
          <button className="job-outline-button" onClick={exportApplicants}>
            <Download size={15} /> Export Report
          </button>
        </div>

        <div className="job-applicant-controls">
          <div className="job-search-box">
            <Search size={16} />
            <input
              value={applicantSearch}
              onChange={(e) => setApplicantSearch(e.target.value)}
              placeholder="Search applicants..."
            />
          </div>
          <select value={applicantStatus} onChange={(e) => setApplicantStatus(e.target.value)}>
            <option value="All">All Status</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
        </div>

        <div className="job-table-wrapper">
          <table className="job-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Designation</th>
                <th>Applied Date</th>
                <th>Job Type</th>
                <th>Location</th>
                <th>Rating</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplicants.map((person) => (
                <tr key={person.name}>
                  <td>
                    <div className="job-table-person">
                      <div className="job-avatar">{person.initials}</div>
                      <strong>{person.name}</strong>
                    </div>
                  </td>
                  <td>{person.role}</td>
                  <td><CalendarDays size={14} /> {person.date}</td>
                  <td>{person.type}</td>
                  <td>{person.location}</td>
                  <td className="job-rating"><Star size={14} fill="currentColor" /> {person.rating}</td>
                  <td><span className={`job-status ${person.status.toLowerCase()}`}>{person.status}</span></td>
                </tr>
              ))}
              {filteredApplicants.length === 0 && (
                <tr><td colSpan="7" className="job-empty">No applicants found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Jobs Views Location */}
      <section className="job-section job-location-panel">
        <div className="job-section-heading">
          <div>
            <h3>Jobs Views Location</h3>
            <p>Overview of job views by location</p>
          </div>
          <button className="job-outline-button"><Download size={15} /> Export Report</button>
        </div>

        <div className="job-location-grid">
          {[
            { country: 'United States', views: '12,450', percent: 75 },
            { country: 'United Kingdom', views: '8,320', percent: 55 },
            { country: 'Canada', views: '6,740', percent: 43 },
            { country: 'Australia', views: '4,280', percent: 30 },
            { country: 'Germany', views: '3,150', percent: 22 }
          ].map((item) => (
            <div className="job-location-row" key={item.country}>
              <div>
                <strong>{item.country}</strong>
                <span>{item.views} Views</span>
              </div>
              <div className="job-location-progress">
                <span style={{ width: `${item.percent}%` }} />
              </div>
              <strong>{item.percent}%</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Job;
