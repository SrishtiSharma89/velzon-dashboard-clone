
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
import WorldMap from '../components/WorldMap';

function Dashboard({ searchQuery }) {
  const [stats, setStats] = useState(null);
  const [pageVisits, setPageVisits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [audiencePeriod, setAudiencePeriod] = useState('ALL');
  const [audienceCountryPeriod, setAudienceCountryPeriod] = useState('Current Week');
  const [devicePeriod, setDevicePeriod] = useState('Current Week');

  useEffect(() => {
    fetch('http://localhost:8000/api/dashboard/stats/', {
      credentials: 'include'
    })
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
    fetch('http://localhost:8000/api/dashboard/page-visits/', {
      credentials: 'include'
    })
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

  const topPagesData = (() => {
    const now = new Date();
    const startDate = new Date(now);

    if (selectedPeriod === 'Today') {
      startDate.setHours(0, 0, 0, 0);
    } else if (selectedPeriod === 'Last Week') {
      startDate.setDate(now.getDate() - 7);
    } else if (selectedPeriod === 'Last Month') {
      startDate.setDate(now.getDate() - 30);
    } else if (selectedPeriod === 'Current Year') {
      startDate.setMonth(0, 1);
      startDate.setHours(0, 0, 0, 0);
    }

    const filteredVisits = pageVisits.filter((visit) => {
      return new Date(visit.visited_at) >= startDate;
    });

    const pageCounts = filteredVisits.reduce((acc, visit) => {
      acc[visit.page] = (acc[visit.page] || 0) + 1;
      return acc;
    }, {});

    const totalVisits = filteredVisits.length;

    return Object.entries(pageCounts)
      .map(([page, count]) => ({
        page,
        active: count,
        users: totalVisits
          ? `${((count / totalVisits) * 100).toFixed(1)}%`
          : '0%'
      }))
      .sort((a, b) => b.active - a.active);
  })();

  const deviceData = (() => {
    const now = new Date();
    const startDate = new Date(now);

    if (devicePeriod === 'Today') {
      startDate.setHours(0, 0, 0, 0);
    } else if (devicePeriod === 'Last Week') {
      startDate.setDate(now.getDate() - 7);
    } else if (devicePeriod === 'Last Month') {
      startDate.setDate(now.getDate() - 30);
    } else if (devicePeriod === 'Current Year') {
      startDate.setMonth(0, 1);
      startDate.setHours(0, 0, 0, 0);
    } else if (devicePeriod === 'Current Week') {
      const day = now.getDay();
      const difference = day === 0 ? 6 : day - 1;

      startDate.setDate(now.getDate() - difference);
      startDate.setHours(0, 0, 0, 0);
    }

    const filteredVisits = pageVisits.filter(
      (visit) => new Date(visit.visited_at) >= startDate
    );

    const counts = {
      Desktop: 0,
      Mobile: 0,
      Tablet: 0
    };

    filteredVisits.forEach((visit) => {
      if (counts[visit.device_type] !== undefined) {
        counts[visit.device_type]++;
      }
    });

    const total = Object.values(counts).reduce(
      (sum, count) => sum + count,
      0
    );

    return {
      Desktop: counts.Desktop,
      Mobile: counts.Mobile,
      Tablet: counts.Tablet,
      total
    };
  })();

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
  const countrySessions = (() => {
    const now = new Date();

    const filteredVisits = pageVisits.filter((visit) => {
      const visitDate = new Date(visit.visited_at);

      if (countryPeriod === '1M') {
        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(now.getMonth() - 1);
        return visitDate >= oneMonthAgo && visitDate <= now;
      }

      if (countryPeriod === '6M') {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(now.getMonth() - 6);
        return visitDate >= sixMonthsAgo && visitDate <= now;
      }

      return true;
    });

    const countryCounts = {};

    filteredVisits.forEach((visit) => {
      const country = visit.country || 'Unknown';
      countryCounts[country] = (countryCounts[country] || 0) + 1;
    });

    const totalVisits = filteredVisits.length;

    return Object.entries(countryCounts)
      .map(([country, count]) => ({
        country,
        sessions: totalVisits
          ? Math.round((count / totalVisits) * 100)
          : 0,
      }))
      .sort((a, b) => b.sessions - a.sessions);
  })();

  const audienceCountryData = (() => {
    const now = new Date();
    const startDate = new Date(now);

    if (audienceCountryPeriod === 'Today') {
      startDate.setHours(0, 0, 0, 0);
    } else if (audienceCountryPeriod === 'Last Week') {
      startDate.setDate(now.getDate() - 7);
    } else if (audienceCountryPeriod === 'Last Month') {
      startDate.setDate(now.getDate() - 30);
    } else if (audienceCountryPeriod === 'Current Year') {
      startDate.setMonth(0, 1);
      startDate.setHours(0, 0, 0, 0);
    } else if (audienceCountryPeriod === 'Current Week') {
      const day = now.getDay();
      const difference = day === 0 ? 6 : day - 1;

      startDate.setDate(now.getDate() - difference);
      startDate.setHours(0, 0, 0, 0);
    }

    const filteredVisits = pageVisits.filter(
      (visit) => new Date(visit.visited_at) >= startDate
    );

    const countryCounts = {};

    filteredVisits.forEach((visit) => {
      const country = visit.country || 'Unknown';

      countryCounts[country] = (countryCounts[country] || 0) + 1;
    });

    const totalVisits = filteredVisits.length;

    return Object.entries(countryCounts)
      .map(([country, count]) => ({
        country,
        sessions: totalVisits
          ? Number(((count / totalVisits) * 100).toFixed(2))
          : 0
      }))
      .sort((a, b) => b.sessions - a.sessions);
  })();

  const referralData = (() => {
    const referralCounts = {};

    pageVisits.forEach((visit) => {
      const referrer = visit.referrer;

      let source = 'Direct';

      if (referrer) {
        try {
          const hostname = new URL(referrer).hostname.toLowerCase();

          if (
            hostname.includes('localhost') ||
            hostname.includes('127.0.0.1')
          ) {
            source = 'Internal';
          } else if (hostname.includes('google.')) {
            source = 'Google';
          } else if (hostname.includes('youtube.com')) {
            source = 'YouTube';
          } else if (
            hostname.includes('facebook.com') ||
            hostname.includes('meta.com')
          ) {
            source = 'Facebook';
          } else if (hostname.includes('linkedin.com')) {
            source = 'LinkedIn';
          } else if (hostname.includes('reddit.com')) {
            source = 'Reddit';
          } else if (hostname.includes('github.com')) {
            source = 'GitHub';
          } else if (hostname.includes('medium.com')) {
            source = 'Medium';
          } else {
            source = 'Other';
          }
        } catch {
          source = 'Other';
        }
      }

      referralCounts[source] = (referralCounts[source] || 0) + 1;
    });

    const totalVisits = Object.values(referralCounts).reduce(
      (sum, count) => sum + count,
      0
    );

    return Object.entries(referralCounts)
      .map(([name, count]) => ({
        name,
        count,
        percentage: totalVisits
          ? `${((count / totalVisits) * 100).toFixed(2)}%`
          : '0%'
      }))
      .sort((a, b) => b.count - a.count);
  })();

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

      {/* First Row - Left Section */}
      <div className="overview-left">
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
      </div>
    

      {/* Live Users By Country */}
      <div className="live-users-card">
        <div className="section-header">
          <h3>Live Users By Country</h3>

          <button type="button" className="export-button">
            Export Report
          </button>
        </div>

        <div className="live-users-content">

        <div className="live-users-map">
          <WorldMap />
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
      </div>

      {/* Sessions by Countries */}
      <div className="country-sessions-card">
        <div className="section-header">
          <h3>Visits by Countries</h3>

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
            <div className="metric-heading">
              <p>Avg. Session</p>
              <span className="metric-icon">◷</span>
            </div>
            <h2>0</h2>
            <div className="metric-progress">
              <div className="metric-progress-fill" style={{ width: '49%' }}></div>
            </div>
            <span className="metric-growth">49% vs. previous period</span>
          </div>

          <div className="audience-metric">
            <div className="metric-heading">
              <p>Conversion Rate</p>
              <span className="metric-icon">%</span>
            </div>
            <h2>0%</h2>
            <div className="metric-progress">
              <div className="metric-progress-fill" style={{ width: '60%' }}></div>
            </div>
            <span className="metric-growth">60% vs. previous period</span>
          </div>

          <div className="audience-metric">
            <div className="metric-heading">
              <p>Avg. Session Duration</p>
              <span className="metric-icon">◴</span>
            </div>
            <h2>0m 0sec</h2>
            <div className="metric-progress">
              <div className="metric-progress-fill" style={{ width: '37%' }}></div>
            </div>
            <span className="metric-growth">37% vs. previous period</span>
          </div>
        </div>

      </div>
      
      {/* Audiences Sessions by Country */}
      <div className="audience-country-card">
        <div className="section-header">
          <h3>Audiences Visits by Country</h3>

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
            <p>Desktop Visits</p>
            <h2>{deviceData.Desktop.toLocaleString()}</h2>
            <span>
              {deviceData.total
                ? `${((deviceData.Desktop / deviceData.total) * 100).toFixed(2)}%`
                : '0%'}
            </span>
          </div>

          <div className="device-item">
            <div className="device-icon mobile">
              <Smartphone size={24} />
            </div>
            <p>Mobile Visits</p>
            <h2>{deviceData.Mobile.toLocaleString()}</h2>
            <span>
              {deviceData.total
                ? `${((deviceData.Mobile / deviceData.total) * 100).toFixed(2)}%`
                : '0%'}
            </span>
          </div>

          <div className="device-item">
            <div className="device-icon tablet">
              <Tablet size={24} />
            </div>
            <p>Tablet Visits</p>
            <h2>{deviceData.Tablet.toLocaleString()}</h2>
            <span>
              {deviceData.total
                ? `${((deviceData.Tablet / deviceData.total) * 100).toFixed(2)}%`
                : '0%'}
            </span>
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
            <p>Total Referral Visits</p>
            <h2>
              {referralData.reduce((total, item) => total + item.count, 0).toLocaleString()}
            </h2>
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
                <th>% of Visits</th>
              </tr>
            </thead>

            <tbody>
              {topPagesData.map((item) => (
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
