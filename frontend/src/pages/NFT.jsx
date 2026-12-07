
import { useMemo, useState } from 'react';
import {
  Search, Plus, ArrowUpRight, ArrowDownRight, Heart,
  Eye, Clock, MoreHorizontal, ShoppingBag, Image,
  Users, Wallet, TrendingUp, Gavel, ExternalLink,
  ChevronRight, Globe, Filter
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area,
  XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import './NFT.css';

const artworks = [
  { id: 1, title: 'Abstract Face Painting', creator: 'Alex Morgan', price: '2.45 ETH', likes: 245, image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600' },
  { id: 2, title: 'Colorful Abstract Art', creator: 'Sarah Wilson', price: '1.80 ETH', likes: 189, image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600' },
  { id: 3, title: 'Digital Dream', creator: 'David Lee', price: '3.20 ETH', likes: 312, image: 'https://images.unsplash.com/photo-1634986666676-ec8fd927c23d?w=600' },
  { id: 4, title: 'Neon Landscape', creator: 'Emma Stone', price: '1.25 ETH', likes: 156, image: 'https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=600' },
];

const bids = [
  { name: 'Alex Morgan', artwork: 'Abstract Face Painting', amount: '2.45 ETH', time: '2 min ago', avatar: 'AM' },
  { name: 'Sarah Wilson', artwork: 'Colorful Abstract Art', amount: '1.80 ETH', time: '15 min ago', avatar: 'SW' },
  { name: 'David Lee', artwork: 'Digital Dream', amount: '3.20 ETH', time: '30 min ago', avatar: 'DL' },
  { name: 'Emma Stone', artwork: 'Neon Landscape', amount: '1.25 ETH', time: '1 hour ago', avatar: 'ES' },
];

const recentNFTs = [
  { name: 'Abstract Face Painting', creator: 'Alex Morgan', category: 'Art', price: '2.45 ETH', highestBid: '3.10 ETH', status: 'Live' },
  { name: 'Colorful Abstract Art', creator: 'Sarah Wilson', category: 'Art', price: '1.80 ETH', highestBid: '2.25 ETH', status: 'Live' },
  { name: 'Digital Dream', creator: 'David Lee', category: 'Collectible', price: '3.20 ETH', highestBid: '3.75 ETH', status: 'Live' },
  { name: 'Neon Landscape', creator: 'Emma Stone', category: 'Photography', price: '1.25 ETH', highestBid: '1.60 ETH', status: 'Sold' },
  { name: 'Pixel Universe', creator: 'John Carter', category: 'Gaming', price: '0.95 ETH', highestBid: '1.20 ETH', status: 'Live' },
];

const collections = [
  { name: 'Creative Art', items: '245 Items', floor: '1.25 ETH', image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=600' },
  { name: 'Digital World', items: '180 Items', floor: '2.10 ETH', image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=600' },
  { name: 'Modern Abstract', items: '320 Items', floor: '0.85 ETH', image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600' },
];

const chartData = [
  { month: 'Jan', value: 25 }, { month: 'Feb', value: 38 },
  { month: 'Mar', value: 30 }, { month: 'Apr', value: 52 },
  { month: 'May', value: 42 }, { month: 'Jun', value: 68 },
  { month: 'Jul', value: 55 }, { month: 'Aug', value: 82 },
  { month: 'Sep', value: 65 }, { month: 'Oct', value: 90 },
  { month: 'Nov', value: 75 }, { month: 'Dec', value: 100 },
];

const creators = [
  { name: 'Alex Morgan', handle: '@alexmorgan', value: '245.8 ETH', avatar: 'AM' },
  { name: 'Sarah Wilson', handle: '@sarahw', value: '198.4 ETH', avatar: 'SW' },
  { name: 'David Lee', handle: '@davidlee', value: '175.2 ETH', avatar: 'DL' },
  { name: 'Emma Stone', handle: '@emmastone', value: '142.6 ETH', avatar: 'ES' },
];

export default function NFT() {
  const [period, setPeriod] = useState('All');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  const filteredNFTs = useMemo(() => recentNFTs.filter((nft) => {
    const matchesSearch = `${nft.name} ${nft.creator} ${nft.category}`
      .toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === 'All' || nft.status === status;
    return matchesSearch && matchesStatus;
  }), [search, status]);

  return (
    <div className="nft-page">
      <div className="nft-page-heading">
        <div>
          <h2>NFT Dashboard</h2>
          <p>Welcome back! Here's what's happening with your marketplace.</p>
        </div>
        <button className="nft-create-btn">
          <Plus size={16} /> Create NFT
        </button>
      </div>

      {/* Hero */}
      <section className="nft-hero">
        <div className="nft-hero-content">
          <span className="nft-hero-tag">NFT MARKETPLACE</span>
          <h1>Discover, Collect, Sell<br />and Create Your Own NFT</h1>
          <p>Explore the world of digital art and collect unique creations from talented artists.</p>
          <div className="nft-hero-actions">
            <button>Explore Now <ArrowUpRight size={16} /></button>
            <button className="nft-outline-btn">Create NFT <Plus size={16} /></button>
          </div>
        </div>
        <div className="nft-hero-art">
          <img src="https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=700" alt="Featured digital artwork" />
        </div>
      </section>

      {/* Statistics */}
      <section className="nft-stats-grid">
        {[
          { label: 'Total Revenue', value: '$34,567', change: '+12.5%', icon: Wallet, positive: true },
          { label: 'Total NFTs', value: '1,245', change: '+8.2%', icon: Image, positive: true },
          { label: 'Total Creators', value: '890', change: '+5.4%', icon: Users, positive: true },
          { label: 'Total Sales', value: '3,456', change: '-2.1%', icon: ShoppingBag, positive: false },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div className="nft-stat-card" key={item.label}>
              <div className="nft-stat-top">
                <span>{item.label}</span>
                <div className="nft-stat-icon"><Icon size={19} /></div>
              </div>
              <h3>{item.value}</h3>
              <div className="nft-stat-bottom">
                <span className={item.positive ? 'nft-positive' : 'nft-negative'}>
                  {item.positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {item.change}
                </span>
                <span>vs. last month</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Revenue chart and bids */}
      <section className="nft-two-column">
        <div className="nft-card nft-revenue-card">
          <div className="nft-section-heading">
            <div>
              <h3>Revenue</h3>
              <p>Revenue overview from NFT sales</p>
            </div>
            <select value={period} onChange={(e) => setPeriod(e.target.value)}>
              <option>All</option><option>1M</option><option>6M</option><option>1Y</option>
            </select>
          </div>
          <div className="nft-revenue-total">
            <h2>$34,567.89</h2>
            <span className="nft-positive"><TrendingUp size={14} /> 12.5%</span>
          </div>
          <div className="nft-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="nftRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#405189" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#405189" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eef0f3" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#405189" strokeWidth={2} fill="url(#nftRevenueGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="nft-card">
          <div className="nft-section-heading">
            <div><h3>History of Bids</h3><p>Latest bids on your artworks</p></div>
            <button className="nft-text-btn">View All <ChevronRight size={15} /></button>
          </div>
          <div className="nft-bids-list">
            {bids.map((bid) => (
              <div className="nft-bid-item" key={bid.name}>
                <div className="nft-avatar">{bid.avatar}</div>
                <div className="nft-bid-info">
                  <strong>{bid.name}</strong>
                  <span>{bid.artwork}</span>
                </div>
                <div className="nft-bid-price">
                  <strong>{bid.amount}</strong>
                  <span>{bid.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured artworks */}
      <section className="nft-card">
        <div className="nft-section-heading">
          <div><h3>Featured NFTs Artworks</h3><p>Explore our handpicked digital artworks</p></div>
          <button className="nft-text-btn">View All <ChevronRight size={15} /></button>
        </div>
        <div className="nft-artwork-grid">
          {artworks.map((art) => (
            <article className="nft-artwork-card" key={art.id}>
              <div className="nft-artwork-image">
                <img src={art.image} alt={art.title} />
                <button className="nft-heart"><Heart size={16} /></button>
              </div>
              <div className="nft-artwork-details">
                <h4>{art.title}</h4>
                <span>By {art.creator}</span>
                <div className="nft-artwork-footer">
                  <div><small>Current Bid</small><strong>{art.price}</strong></div>
                  <span><Heart size={14} /> {art.likes}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Top artworks and creators */}
      <section className="nft-two-column">
        <div className="nft-card">
          <div className="nft-section-heading">
            <div><h3>Top Artworks</h3><p>Most popular artworks this week</p></div>
            <button className="nft-text-btn">View All <ChevronRight size={15} /></button>
          </div>
          <div className="nft-top-art-list">
            {artworks.map((art, index) => (
              <div className="nft-top-art-item" key={art.id}>
                <span className="nft-rank">{String(index + 1).padStart(2, '0')}</span>
                <img src={art.image} alt={art.title} />
                <div><strong>{art.title}</strong><span>{art.creator}</span></div>
                <strong>{art.price}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="nft-card">
          <div className="nft-section-heading">
            <div><h3>Popular Creators</h3><p>Top creators in the marketplace</p></div>
            <button className="nft-text-btn">View All <ChevronRight size={15} /></button>
          </div>
          <div className="nft-creators-list">
            {creators.map((creator, index) => (
              <div className="nft-creator-item" key={creator.name}>
                <div className="nft-creator-avatar">{creator.avatar}</div>
                <div className="nft-creator-info"><strong>{creator.name}</strong><span>{creator.handle}</span></div>
                <div className="nft-creator-value"><strong>{creator.value}</strong><span>Volume</span></div>
                <button className="nft-follow-btn">Follow</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent NFTs table */}
      <section className="nft-card">
        <div className="nft-section-heading nft-table-heading">
          <div><h3>Recent NFTs</h3><p>Recently added items in the marketplace</p></div>
          <div className="nft-table-controls">
            <div className="nft-table-search"><Search size={16} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search NFTs..." /></div>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All</option><option>Live</option><option>Sold</option>
            </select>
          </div>
        </div>
        <div className="nft-table-wrap">
          <table className="nft-table">
            <thead><tr><th>Artwork</th><th>Creator</th><th>Category</th><th>Price</th><th>Highest Bid</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {filteredNFTs.map((nft) => (
                <tr key={nft.name}>
                  <td><strong>{nft.name}</strong></td>
                  <td>{nft.creator}</td><td>{nft.category}</td>
                  <td>{nft.price}</td><td>{nft.highestBid}</td>
                  <td><span className={`nft-status ${nft.status.toLowerCase()}`}>{nft.status}</span></td>
                  <td><button className="nft-more-btn"><MoreHorizontal size={18} /></button></td>
                </tr>
              ))}
              {filteredNFTs.length === 0 && <tr><td colSpan="7" className="nft-empty">No NFTs found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {/* Collections and worldwide */}
      <section className="nft-two-column">
        <div className="nft-card">
          <div className="nft-section-heading">
            <div><h3>Top Collections</h3><p>Popular NFT collections</p></div>
            <button className="nft-text-btn">View All <ChevronRight size={15} /></button>
          </div>
          <div className="nft-collections-list">
            {collections.map((collection) => (
              <div className="nft-collection-item" key={collection.name}>
                <img src={collection.image} alt={collection.name} />
                <div><strong>{collection.name}</strong><span>{collection.items}</span></div>
                <div className="nft-collection-floor"><strong>{collection.floor}</strong><span>Floor Price</span></div>
              </div>
            ))}
          </div>
        </div>
        <div className="nft-card nft-worldwide-card">
          <div className="nft-section-heading">
            <div><h3>Worldwide</h3><p>Marketplace activity by region</p></div>
            <Globe size={20} />
          </div>
          <div className="nft-world-map">
            <Globe size={110} strokeWidth={0.8} />
            <span>Global Marketplace</span>
          </div>
          {[
            { country: 'United States', value: '35%' },
            { country: 'United Kingdom', value: '25%' },
            { country: 'Germany', value: '20%' },
            { country: 'Other Countries', value: '20%' },
          ].map((item) => (
            <div className="nft-country-row" key={item.country}>
              <span>{item.country}</span><strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
