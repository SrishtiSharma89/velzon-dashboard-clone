
import {
  Users,
  Activity,
  Clock3,
  MousePointerClick,
  TrendingUp,
  TrendingDown,
  Monitor,
  Smartphone,
  Tablet
} from 'lucide-react';
import { useEffect, useState } from 'react';

function Dashboard({ searchQuery }) {
  const [stats, setStats] = useState(null);
  const [pageVisits, setPageVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [audiencePeriod, setAudiencePeriod] = useState('ALL');
  const [audienceCountryPeriod, setAudienceCountryPeriod] = useState('Current Week');
  const [devicePeriod, setDevicePeriod] = useState('Current Week');

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dashboard/stats/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard statistics');
        }

        return response.json();
      })
      .then((data) => {
        console.log('Dashboard Stats:', data);
        setStats(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching dashboard stats:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/dashboard/page-visits/')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch page visits');
        }

        return response.json();
      })
      .then((data) => {
        console.log('Page Visits:', data);
        setPageVisits(data);
      })
      .catch((error) => {
        console.error('Error fetching page visits:', error);
      });
  }, []);

  const [selectedPeriod, setSelectedPeriod] = useState('Today');
  const [showAllReferrals, setShowAllReferrals] = useState(false);
  const [countryPeriod, setCountryPeriod] = useState('ALL');

  const topPagesData = {
    Today: [
      { page: '/themesbrand/skote-25867', active: 99, users: '25.3%' },
      { page: '/dashonic/chat-24518', active: 86, users: '22.7%' },
      { page: '/skote/timeline-27391', active: 64, users: '18.7%' },
      { page: '/themesbrand/minia-26441', active: 53, users: '14.2%' },
      { page: '/dashon/dashboard-29873', active: 33, users: '12.6%' },
      { page: '/doot/chats-29964', active: 20, users: '10.9%' },
      { page: '/steex/pages-29739', active: 10, users: '07.3%' }
    ],

    'Last Week': [
      { page: '/themesbrand/skote-25867', active: 420, users: '28.3%' },
      { page: '/dashonic/chat-24518', active: 350, users: '24.7%' },
      { page: '/skote/timeline-27391', active: 290, users: '19.7%' },
      { page: '/themesbrand/minia-26441', active: 210, users: '15.2%' },
      { page: '/dashon/dashboard-29873', active: 150, users: '12.1%' }
    ],

    'Last Month': [
      { page: '/themesbrand/skote-25867', active: 1850, users: '30.3%' },
      { page: '/dashonic/chat-24518', active: 1420, users: '25.7%' },
      { page: '/skote/timeline-27391', active: 980, users: '18.7%' },
      { page: '/themesbrand/minia-26441', active: 750, users: '14.2%' },
      { page: '/dashon/dashboard-29873', active: 530, users: '11.1%' }
    ],

    'Current Year': [
      { page: '/themesbrand/skote-25867', active: 12500, users: '32.3%' },
      { page: '/dashonic/chat-24518', active: 9800, users: '26.7%' },
      { page: '/skote/timeline-27391', active: 7200, users: '19.7%' },
      { page: '/themesbrand/minia-26441', active: 5100, users: '13.2%' },
      { page: '/dashon/dashboard-29873', active: 3800, users: '08.1%' }
    ]
  };

  const exportReferrals = () => {
    const headers = ['Referral Source', 'Percentage'];

    const rows = referralData.map((item) => [
      item.name,
      item.percentage
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], {
      type: 'text/csv;charset=utf-8;'
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'top-referrals.csv';

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
  };

  const analyticsCards = [
    {
      title: 'Users',
      value: '0k',
      percentage: '16.24%',
      comparison: 'vs. previous month',
      icon: Users,
      trend: 'up',
      color: 'blue'
    },
    {
      title: 'Sessions',
      value: '0k',
      percentage: '3.96%',
      comparison: 'vs. previous month',
      icon: Activity,
      trend: 'up',
      color: 'green'
    },
    {
      title: 'Avg. Visit Duration',
      value: '0m 0sec',
      percentage: '0.24%',
      comparison: 'vs. previous month',
      icon: Clock3,
      trend: 'down',
      color: 'orange'
    },
    {
      title: 'Bounce Rate',
      value: '0%',
      percentage: '7.05%',
      comparison: 'vs. previous month',
      icon: MousePointerClick,
      trend: 'down',
      color: 'purple'
    }
  ];
  const liveUsersData = [
    { duration: '0 - 30', sessions: '2,250', views: '4,250' },
    { duration: '31 - 60', sessions: '1,501', views: '2,050' },
    { duration: '61 - 120', sessions: '750', views: '1,600' },
    { duration: '121 - 240', sessions: '540', views: '1,040' }
  ];
  const countrySessions = [
    { country: 'Nepal', sessions: 85 },
    { country: 'India', sessions: 72 },
    { country: 'United States', sessions: 60 },
    { country: 'China', sessions: 48 },
    { country: 'United Kingdom', sessions: 35 }
  ];
  const audienceCountryData = [
    { country: 'United States', sessions: 85 },
    { country: 'India', sessions: 70 },
    { country: 'United Kingdom', sessions: 55 },
    { country: 'Canada', sessions: 40 },
    { country: 'Nepal', sessions: 30 }
  ];

  const referralData = [
    { name: 'www.google.com', percentage: '24.58%' },
    { name: 'www.youtube.com', percentage: '17.51%' },
    { name: 'www.meta.com', percentage: '23.05%' },
    { name: 'www.medium.com', percentage: '12.22%' },
    { name: 'Other', percentage: '17.58%' },
    { name: 'www.linkedin.com', percentage: '9.45%' },
    { name: 'www.reddit.com', percentage: '7.82%' },
    { name: 'www.github.com', percentage: '5.64%' }
  ];

  return (
    <div className="dashboard-page">

      {/* Page Heading */}
      <div className="dashboard-heading">
        <div>
          <h1>Analytics</h1>
          <p>Welcome to your Analytics Dashboard!</p>
        </div>

        <div className="breadcrumb">
          <span>Dashboards</span>
          <span>/</span>
          <strong>Analytics</strong>
        </div>
      </div>

      {/* Trial Notice */}
      <div className="trial-banner">
        <div>
          <h3>Your free trial expired in 17 days</h3>
          <p>Upgrade your plan to continue enjoying all features.</p>
        </div>

        <button type="button">Upgrade</button>
      </div>

      {/* Analytics Summary Cards */}
      <div className="stats-container analytics-stats">
        {analyticsCards.map((card) => {
          const Icon = card.icon;
          const TrendIcon =
            card.trend === 'up' ? TrendingUp : TrendingDown;

          return (
            <div className="stat-card analytics-card" key={card.title}>
              <div className="analytics-card-content">
                <p>{card.title}</p>
                <h2>{card.value}</h2>

                <div className={`analytics-trend ${card.trend}`}>
                  <TrendIcon size={14} />
                  <span>{card.percentage}</span>
                  <span className="comparison">
                    {card.comparison}
                  </span>
                </div>
              </div>

              <div className={`stat-icon ${card.color}`}>
                <Icon size={24} />
              </div>
            </div>
          );
        })}
      </div>
      {/* Live Users By Country */}
      <div className="live-users-card">
        <div className="section-header">
          <h3>Live Users By Country</h3>

          <button type="button" className="export-button">
            Export Report
          </button>
        </div>

        <div className="table-wrapper">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Duration (Secs)</th>
                <th>Sessions</th>
                <th>Views</th>
              </tr>
            </thead>

            <tbody>
              {liveUsersData.map((item) => (
                <tr key={item.duration}>
                  <td>{item.duration}</td>
                  <td>{item.sessions}</td>
                  <td>{item.views}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sessions by Countries */}
      <div className="country-sessions-card">
        <div className="section-header">
          <h3>Sessions by Countries</h3>

          <div className="country-filters">
            <button
              className={countryPeriod === 'ALL' ? 'active' : ''}
              onClick={() => setCountryPeriod('ALL')}
            >
              ALL
            </button>

            <button
              className={countryPeriod === '1M' ? 'active' : ''}
              onClick={() => setCountryPeriod('1M')}
            >
              1M
            </button>

            <button
              className={countryPeriod === '6M' ? 'active' : ''}
              onClick={() => setCountryPeriod('6M')}
            >
              6M
            </button>
          </div>
        </div>

        <div className="country-list">
          {countrySessions.map((item) => (
            <div className="country-item" key={item.country}>
              <div className="country-info">
                <span>{item.country}</span>
                <strong>{item.sessions}%</strong>
              </div>

              <div className="country-progress">
                <div
                  className="country-progress-fill"
                  style={{ width: `${item.sessions}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Audiences Metrics */}
      <div className="audiences-metrics-card">
        <div className="section-header">
          <h3>Audiences Metrics</h3>

          <div className="country-filters">
            <button
              className={audiencePeriod === 'ALL' ? 'active' : ''}
              onClick={() => setAudiencePeriod('ALL')}
            >
              ALL
            </button>

            <button
              className={audiencePeriod === '1M' ? 'active' : ''}
              onClick={() => setAudiencePeriod('1M')}
            >
              1M
            </button>

            <button
              className={audiencePeriod === '6M' ? 'active' : ''}
              onClick={() => setAudiencePeriod('6M')}
            >
              6M
            </button>

            <button
              className={audiencePeriod === '1Y' ? 'active' : ''}
              onClick={() => setAudiencePeriod('1Y')}
            >
              1Y
            </button>
          </div>
        </div>

        <div className="audiences-metrics-grid">
          <div className="audience-metric">
            <p>Avg. Session</p>
            <h2>0</h2>
            <span className="metric-growth">49% vs. previous period</span>
          </div>

          <div className="audience-metric">
            <p>Conversion Rate</p>
            <h2>0%</h2>
            <span className="metric-growth">60% vs. previous period</span>
          </div>

          <div className="audience-metric">
            <p>Avg. Session Duration</p>
            <h2>0m 0sec</h2>
            <span className="metric-growth">37% vs. previous period</span>
          </div>
        </div>
      </div>
      {/* Audiences Sessions by Country */}
      <div className="audience-country-card">
        <div className="section-header">
          <h3>Audiences Sessions by Country</h3>

          <select
            className="period-select"
            value={audienceCountryPeriod}
            onChange={(e) => setAudienceCountryPeriod(e.target.value)}
          >
            <option>Today</option>
            <option>Last Week</option>
            <option>Last Month</option>
            <option>Current Year</option>
            <option>Current Week</option>
          </select>
        </div>

        <div className="audience-country-list">
          {audienceCountryData.map((item) => (
            <div className="country-item" key={item.country}>
              <div className="country-info">
                <span>{item.country}</span>
                <strong>{item.sessions}%</strong>
              </div>

              <div className="country-progress">
                <div
                  className="country-progress-fill"
                  style={{ width: `${item.sessions}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Users by Device */}
      <div className="device-users-card">
        <div className="section-header">
          <h3>Users by Device</h3>

          <select
            className="period-select"
            value={devicePeriod}
            onChange={(e) => setDevicePeriod(e.target.value)}
          >
            <option>Today</option>
            <option>Last Week</option>
            <option>Last Month</option>
            <option>Current Year</option>
            <option>Current Week</option>
          </select>
        </div>

        <div className="device-users-grid">
          <div className="device-item">
            <div className="device-icon desktop">
              <Monitor size={24} />
            </div>
            <p>Desktop Users</p>
            <h2>78.56k</h2>
            <span>2.08%</span>
          </div>

          <div className="device-item">
            <div className="device-icon mobile">
              <Smartphone size={24} />
            </div>
            <p>Mobile Users</p>
            <h2>105.02k</h2>
            <span>10.52%</span>
          </div>

          <div className="device-item">
            <div className="device-icon tablet">
              <Tablet size={24} />
            </div>
            <p>Tablet Users</p>
            <h2>42.89k</h2>
            <span>7.36%</span>
          </div>
        </div>
      </div>

      {/* Top Referrals Pages */}
      <div className="referrals-card">
        <div className="section-header">
          <h3>Top Referrals Pages</h3>

          <button
            type="button"
            className="export-button"
            onClick={exportReferrals}
          >
            Export Report
          </button>
        </div>

        <div className="referrals-summary">
          <div>
            <p>Total Referrals Page</p>
            <h2>725,800</h2>
            <span>15.72% vs. previous month</span>
          </div>
        </div>

        <div className="referrals-list">
          {referralData
            .slice(0, showAllReferrals ? 8 : 5)
            .map((item) => (
              <div className="referral-item" key={item.name}>
                <div className="referral-info">
                  <span>{item.name}</span>
                  <strong>{item.percentage}</strong>
                </div>

                <div className="country-progress">
                  <div
                    className="country-progress-fill"
                    style={{ width: item.percentage }}
                  ></div>
                </div>
              </div>
            ))}
        </div>

        <button
          type="button"
          className="show-all-button"
          onClick={() => setShowAllReferrals(!showAllReferrals)}
        >
          {showAllReferrals ? 'Show Less' : 'Show All'}
        </button>

      </div>

      {/* Top Pages */}
      <div className="top-pages-card">
        <div className="section-header">
          <h3>Top Pages</h3>

          <select
            className="period-select"
            value={selectedPeriod} //value={selectedPeriod} displays the currently selected period.
            onChange={(e) => setSelectedPeriod(e.target.value)} //onChange updates the state whenever you select a different period.
          >
            <option>Today</option>
            <option>Last Week</option>
            <option>Last Month</option>
            <option>Current Year</option>
          </select>
        </div>

        <div className="table-wrapper">
          <table className="analytics-table top-pages-table">
            <thead>
              <tr>
                <th>Active Page</th>
                <th>Active</th>
                <th>Users</th>
              </tr>
            </thead>

            <tbody>
              {topPagesData[selectedPeriod].map((item) => (
                <tr key={item.page}>
                  <td>{item.page}</td>
                  <td>{item.active}</td>
                  <td>{item.users}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
