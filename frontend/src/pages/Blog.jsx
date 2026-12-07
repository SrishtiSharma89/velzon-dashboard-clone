
import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import {
  Users,
  FileText,
  Heart,
  Eye,
  MessageCircle,
  Share2,
  Search,
  CalendarDays,
  MoreHorizontal,
  ArrowUpRight,
  Smartphone,
  Monitor,
  Tablet,
  TrendingUp,
  Clock
} from 'lucide-react';
import './Blog.css';

const stats = [
  { title: 'Followers', value: '24,568', change: '+12.8%', icon: Users, color: 'blue' },
  { title: 'Total Posts', value: '1,245', change: '+8.2%', icon: FileText, color: 'purple' },
  { title: 'Total Likes', value: '85,420', change: '+15.4%', icon: Heart, color: 'pink' },
  { title: 'Total Views', value: '2.4M', change: '+10.6%', icon: Eye, color: 'green' }
];

const visitors = [
  { day: 'Mon', visitors: 3200 },
  { day: 'Tue', visitors: 4100 },
  { day: 'Wed', visitors: 3600 },
  { day: 'Thu', visitors: 5200 },
  { day: 'Fri', visitors: 4700 },
  { day: 'Sat', visitors: 6100 },
  { day: 'Sun', visitors: 5600 }
];

const socialShares = [
  { name: 'Facebook', shares: '12,450', percent: 85, color: '#405189', initials: 'f' },
  { name: 'Instagram', shares: '9,320', percent: 70, color: '#e83e8c', initials: 'ig' },
  { name: 'WhatsApp', shares: '7,840', percent: 60, color: '#25a56a', initials: 'wa' },
  { name: 'Telegram', shares: '5,620', percent: 45, color: '#299cdb', initials: 'tg' },
  { name: 'YouTube', shares: '4,280', percent: 35, color: '#f06548', initials: 'yt' }
];

const comments = [
  { name: 'Anna Adame', time: '2 hours ago', text: 'Really helpful article! Thanks for sharing these insights.', initials: 'AA', color: 'blue' },
  { name: 'Michael Morris', time: '5 hours ago', text: 'Great content. Looking forward to more articles like this.', initials: 'MM', color: 'purple' },
  { name: 'Nancy Martino', time: 'Yesterday', text: 'This was exactly what I was looking for. Well explained!', initials: 'NM', color: 'pink' },
  { name: 'Thomas Taylor', time: 'Yesterday', text: 'Very informative. Keep up the good work!', initials: 'TT', color: 'green' }
];

const articles = [
  { title: 'How to Build a Successful Digital Marketing Strategy', category: 'Marketing', date: '12 Dec, 2026', comments: 45, likes: 256, shares: 82, views: '12.5k', status: 'Published' },
  { title: '10 Essential UI Design Principles for Beginners', category: 'Design', date: '10 Dec, 2026', comments: 32, likes: 189, shares: 64, views: '9.8k', status: 'Published' },
  { title: 'The Future of Artificial Intelligence in Business', category: 'Technology', date: '08 Dec, 2026', comments: 58, likes: 342, shares: 120, views: '18.2k', status: 'Published' },
  { title: 'A Complete Guide to Modern Web Development', category: 'Development', date: '05 Dec, 2026', comments: 27, likes: 154, shares: 48, views: '7.4k', status: 'Draft' },
  { title: 'Tips for Growing Your Online Community', category: 'Lifestyle', date: '02 Dec, 2026', comments: 41, likes: 218, shares: 95, views: '11.6k', status: 'Published' }
];

const deviceData = [
  { name: 'Desktop', value: 52, icon: Monitor, color: '#405189' },
  { name: 'Mobile', value: 35, icon: Smartphone, color: '#0ab39c' },
  { name: 'Tablet', value: 13, icon: Tablet, color: '#f7b84b' }
];

function Blog() {
  const [visitorPeriod, setVisitorPeriod] = useState('This Week');
  const [devicePeriod, setDevicePeriod] = useState('This Month');
  const [articleSearch, setArticleSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('Newest');

  const filteredArticles = useMemo(() => {
    let result = articles.filter((article) => {
      const matchesSearch = `${article.title} ${article.category}`
        .toLowerCase()
        .includes(articleSearch.toLowerCase());

      const matchesCategory =
        categoryFilter === 'All' || article.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });

    if (sortOrder === 'Newest') {
      result = [...result].reverse();
    }

    return result;
  }, [articleSearch, categoryFilter, sortOrder]);

  return (
    <div className="blog-dashboard">
      <div className="blog-page-heading">
        <div>
          <h2>Blog Dashboard</h2>
          <p>Welcome back! Here's what's happening with your blog today.</p>
        </div>
        <button className="blog-primary-button">
          <FileText size={16} /> Create Post
        </button>
      </div>

      {/* Statistics */}
      <div className="blog-stats-grid">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="blog-stat-card" key={item.title}>
              <div className="blog-stat-top">
                <span>{item.title}</span>
                <div className={`blog-stat-icon ${item.color}`}>
                  <Icon size={19} />
                </div>
              </div>
              <h3>{item.value}</h3>
              <div className="blog-stat-bottom">
                <span><TrendingUp size={13} /> {item.change}</span>
                <small>vs. previous month</small>
              </div>
            </div>
          );
        })}
      </div>

      {/* Visitor Chart and Social Shares */}
      <div className="blog-main-grid">
        <section className="blog-panel">
          <div className="blog-section-heading">
            <div>
              <h3>Site Visitors</h3>
              <p>Website visitor statistics</p>
            </div>
            <select value={visitorPeriod} onChange={(e) => setVisitorPeriod(e.target.value)}>
              <option>This Week</option>
              <option>Today</option>
              <option>Last Month</option>
              <option>Current Year</option>
            </select>
          </div>

          <div className="blog-visitor-summary">
            <div>
              <h2>45,320</h2>
              <span>Total Visitors</span>
            </div>
            <span className="blog-growth">+12.5% <ArrowUpRight size={14} /></span>
          </div>

          <div className="blog-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visitors}>
                <defs>
                  <linearGradient id="blogVisitorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#405189" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#405189" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="visitors"
                  stroke="#405189"
                  strokeWidth={2}
                  fill="url(#blogVisitorGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="blog-panel">
          <div className="blog-section-heading">
            <div>
              <h3>Top Social Media Shares</h3>
              <p>Traffic from social platforms</p>
            </div>
            <button className="blog-more-button"><MoreHorizontal size={20} /></button>
          </div>

          <div className="blog-social-list">
            {socialShares.map((social) => (
              <div className="blog-social-item" key={social.name}>
                <div className="blog-social-top">
                  <div className="blog-social-name">
                    <span style={{ background: social.color }}>{social.initials}</span>
                    <strong>{social.name}</strong>
                  </div>
                  <strong>{social.shares}</strong>
                </div>
                <div className="blog-progress">
                  <span style={{ width: `${social.percent}%`, background: social.color }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Comments */}
      <section className="blog-panel blog-comments-panel">
        <div className="blog-section-heading">
          <div>
            <h3>Recent Comments</h3>
            <p>Latest comments from your readers</p>
          </div>
          <button className="blog-view-all">View All <ArrowUpRight size={14} /></button>
        </div>

        <div className="blog-comments-grid">
          {comments.map((comment) => (
            <div className="blog-comment-card" key={comment.name}>
              <div className="blog-comment-top">
                <div className="blog-comment-author">
                  <div className={`blog-avatar ${comment.color}`}>{comment.initials}</div>
                  <div>
                    <strong>{comment.name}</strong>
                    <small><Clock size={11} /> {comment.time}</small>
                  </div>
                </div>
                <button className="blog-more-button"><MoreHorizontal size={18} /></button>
              </div>
              <p>{comment.text}</p>
              <div className="blog-comment-footer">
                <span><MessageCircle size={13} /> Reply</span>
                <span><Heart size={13} /> Like</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Articles */}
      <section className="blog-panel">
        <div className="blog-section-heading">
          <div>
            <h3>Recent Articles</h3>
            <p>Manage your latest blog posts</p>
          </div>
          <button className="blog-view-all">View All <ArrowUpRight size={14} /></button>
        </div>

        <div className="blog-article-controls">
          <div className="blog-search-box">
            <Search size={16} />
            <input
              value={articleSearch}
              onChange={(e) => setArticleSearch(e.target.value)}
              placeholder="Search articles..."
            />
          </div>

          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option>All</option>
            <option>Marketing</option>
            <option>Design</option>
            <option>Technology</option>
            <option>Development</option>
            <option>Lifestyle</option>
          </select>

          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option>Newest</option>
            <option>Oldest</option>
          </select>
        </div>

        <div className="blog-table-wrapper">
          <table className="blog-table">
            <thead>
              <tr>
                <th>Article Title</th>
                <th>Category</th>
                <th>Post Date</th>
                <th>Comments</th>
                <th>Likes</th>
                <th>Shares</th>
                <th>Viewers</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredArticles.map((article) => (
                <tr key={article.title}>
                  <td className="blog-article-title">{article.title}</td>
                  <td><span className="blog-category">{article.category}</span></td>
                  <td><CalendarDays size={13} /> {article.date}</td>
                  <td><MessageCircle size={13} /> {article.comments}</td>
                  <td><Heart size={13} /> {article.likes}</td>
                  <td><Share2 size={13} /> {article.shares}</td>
                  <td><Eye size={13} /> {article.views}</td>
                  <td>
                    <span className={`blog-status ${article.status.toLowerCase()}`}>
                      {article.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredArticles.length === 0 && (
                <tr><td colSpan="8" className="blog-empty">No articles found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Profile Summary and Device Usage */}
      <div className="blog-bottom-grid">
        <section className="blog-panel">
          <div className="blog-section-heading">
            <div>
              <h3>Profile Summary</h3>
              <p>Your blog performance overview</p>
            </div>
            <button className="blog-more-button"><MoreHorizontal size={20} /></button>
          </div>

          <div className="blog-profile-summary">
            <div>
              <span className="blog-summary-icon blue"><FileText size={18} /></span>
              <strong>1,245</strong>
              <small>Total Posts</small>
            </div>
            <div>
              <span className="blog-summary-icon green"><Users size={18} /></span>
              <strong>24,568</strong>
              <small>Subscribers</small>
            </div>
            <div>
              <span className="blog-summary-icon purple"><Eye size={18} /></span>
              <strong>2.4M</strong>
              <small>Total Viewers</small>
            </div>
          </div>
        </section>

        <section className="blog-panel">
          <div className="blog-section-heading">
            <div>
              <h3>Used Device</h3>
              <p>Visitor device breakdown</p>
            </div>
            <select value={devicePeriod} onChange={(e) => setDevicePeriod(e.target.value)}>
              <option>This Month</option>
              <option>This Week</option>
              <option>Today</option>
              <option>This Year</option>
            </select>
          </div>

          <div className="blog-device-list">
            {deviceData.map((device) => {
              const Icon = device.icon;
              return (
                <div className="blog-device-item" key={device.name}>
                  <div className="blog-device-name">
                    <Icon size={17} />
                    <strong>{device.name}</strong>
                  </div>
                  <div className="blog-device-progress">
                    <span style={{ width: `${device.value}%`, background: device.color }} />
                  </div>
                  <strong>{device.value}%</strong>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Blog;
