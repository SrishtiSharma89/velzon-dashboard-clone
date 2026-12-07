
import { useState } from 'react';
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip,
  LineChart, Line, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import {
  Bitcoin, CircleDollarSign, TrendingUp, TrendingDown,
  MoreHorizontal, ChevronDown, ArrowUpRight, ArrowDownRight,
  Wallet, Plus, Newspaper,
} from 'lucide-react';

import './Crypto.css';

const portfolio = [
  { name: 'Bitcoin', value: 20, color: '#405189', symbol: 'BTC', amount: '0.00584875', price: '$19,405.12' },
  { name: 'Ethereum', value: 25, color: '#299cdb', symbol: 'ETH', amount: '2.25842108', price: '$4,055.218' },
  { name: 'Litecoin', value: 15, color: '#f7b84b', symbol: 'LTC', amount: '10.58963217', price: '$1,5824.58' },
  { name: 'Dash', value: 40, color: '#0ab39c', symbol: 'DASH', amount: '204.28568585', price: '$30635.84' },
];

const marketData = [
  { time: '23:00', price: 6625 },
  { time: '01:00', price: 6635 },
  { time: '03:00', price: 6610 },
  { time: '05:00', price: 6590 },
  { time: '07:00', price: 6605 },
  { time: '09:00', price: 6618 },
  { time: '11:00', price: 6575 },
  { time: '13:00', price: 6555 },
  { time: '15:00', price: 6580 },
  { time: '17:00', price: 6590 },
  { time: '19:00', price: 6585 },
  { time: '21:00', price: 6600 },
  { time: '23:00', price: 6590 },
  { time: '01:00', price: 6608 },
  { time: '03:00', price: 6615 },
];

const currencies = [
  { name: 'Bitcoin', symbol: 'BTC', price: '$48,568.025', change: '5.26', balance: '$53,914.025', coins: '1.25634801', up: true, color: '#f7931a' },
  { name: 'Litecoin', symbol: 'LTC', price: '$87142.027', change: '3.07', balance: '$75,854.127', coins: '2.85472161', up: false, color: '#aab0b8' },
  { name: 'Ethereum', symbol: 'ETH', price: '$33,847.961', change: '7.13', balance: '$44,152.185', coins: '1.45612347', up: true, color: '#627eea' },
  { name: 'Binance', symbol: 'BNB', price: '$73,654.421', change: '0.97', balance: '$48,367.125', coins: '0.35734601', up: true, color: '#f3ba2f' },
  { name: 'Tether', symbol: 'USDT', price: '$66,742.077', change: '1.08', balance: '$53,487.083', coins: '3.62912570', up: false, color: '#26a17b' },
  { name: 'Dash', symbol: 'DASH', price: '$34,736.209', change: '4.52', balance: '$15,203.347', coins: '1.85412740', up: true, color: '#008de4' },
  { name: 'Neo', symbol: 'NEO', price: '$56,357.313', change: '2.87', balance: '$61,843.173', coins: '1.87732061', up: false, color: '#77c900' },
  { name: 'Dogecoin', symbol: 'DOGE', price: '$62,357.649', change: '3.45', balance: '$54,843.083', coins: '0.95632087', up: true, color: '#c2a633' },
];

const miniCoins = [
  { name: 'Litecoin', symbol: 'LTC', price: '$2,145,687', change: '+15.08%', color: '#aab0b8', up: true },
  { name: 'Ethereum', symbol: 'ETH', price: '$3,312,870', change: '+08.57%', color: '#627eea', up: true },
  { name: 'Binance', symbol: 'BNB', price: '$1,820,045', change: '-09.21%', color: '#f3ba2f', up: false },
  { name: 'Dash', symbol: 'DASH', price: '$9,458,153', change: '+12.07%', color: '#008de4', up: true },
  { name: 'Tether', symbol: 'USDT', price: '$5,201,458', change: '+14.99%', color: '#26a17b', up: true },
];

const performers = [
  { name: 'Bitcoin', detail: '$18.7 Billions', price: '$12,863.08', change: '+$67.21 (+4.33%)', color: '#f7931a', up: true },
  { name: 'Ethereum', detail: '$27.4 Billions', price: '$8,052.64', change: '+$5.19 (+5.64%)', color: '#627eea', up: true },
  { name: 'Avalanche', detail: '$12.9 Billions', price: '$11,896.13', change: '-$59.01 (-4.08%)', color: '#e84142', up: false },
  { name: 'Dogecoin', detail: '$09.5 Billions', price: '$15,999.06', change: '+$74.05 (+3.12%)', color: '#c2a633', up: true },
  { name: 'Binance', detail: '$14.2 Billions', price: '$13,786.18', change: '-$61.05 (-9.22%)', color: '#f3ba2f', up: false },
  { name: 'Litecoin', detail: '$09.5 Billions', price: '$10,604.27', change: '+$76.12 (+4.92%)', color: '#aab0b8', up: true },
];

const news = [
  { title: 'One stop shop destination on all the latest news in crypto currencies', date: 'Dec 12, 2021', image: '📰' },
  { title: 'Coin Journal is dedicated to delivering stories on the latest crypto', date: 'Dec 03, 2021', image: '💼' },
  { title: 'The bitcoin-holding U.S. senator is trying to “fully integrate” crypto', date: 'Nov 22, 2021', image: '🌊' },
  { title: 'Cryptocurrency price like Bitcoin, Dash, Dogecoin, Ripple and Litecoin', date: 'Nov 18, 2021', image: '📈' },
];

const activity = [
  { type: 'Bought Bitcoin', detail: 'Visa Debit Card ****', amount: '+0.04025745 BTC', date: '25 DEC 2021', up: true },
  { type: 'Sent Ethereum', detail: 'Sofia Cunha', amount: '-0.009025182 ETH', date: '', up: false },
  { type: 'Sell Dash', detail: 'www.cryptomarket.com', amount: '-98.6025422 DASH', date: '24 DEC 2021', up: false },
  { type: 'Sell Dogecoin', detail: 'www.coinmarket.com', amount: '-1058.08025142 DOGE', date: '', up: false },
  { type: 'Bought Litecoin', detail: 'Payment via Wallet', amount: '+0.07225912 LTC', date: '', up: true },
];

function CoinIcon({ color, symbol }) {
  return (
    <span className="crypto-coin-icon" style={{ background: color }}>
      {symbol === 'BTC' ? '₿' : symbol === 'ETH' ? '♦' : symbol === 'USDT' ? '₮' : symbol === 'BNB' ? '◆' : symbol === 'DASH' ? 'Ð' : symbol === 'DOGE' ? 'Ð' : symbol === 'NEO' ? 'N' : 'Ł'}
    </span>
  );
}

function Crypto() {
  const [period, setPeriod] = useState('1M');
  const [tradeTab, setTradeTab] = useState('Buy');
  const [currency, setCurrency] = useState('BTC');
  const [payment, setPayment] = useState('Wallet Balance');
  const [amount, setAmount] = useState('0');
  const [message, setMessage] = useState('');

  const estimatedTotal = (Number(amount || 0) * 2.045585).toFixed(2);

  const handleTrade = () => {
    if (Number(amount) <= 0) {
      setMessage('Please enter an amount greater than zero.');
      return;
    }
    setMessage(`${tradeTab} order preview created for ${amount} ${currency}.`);
  };

  return (
    <div className="crypto-page">
      <div className="crypto-heading">
        <h2>CRYPTO</h2>
      </div>

      <div className="crypto-top-grid">
        <div className="crypto-card crypto-portfolio-card">
          <div className="crypto-card-heading">
            <h3>My Portfolio</h3>
            <select defaultValue="BTC">
              <option>BTC</option>
              <option>ETH</option>
              <option>USD</option>
            </select>
          </div>

          <div className="crypto-donut">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={portfolio} dataKey="value" nameKey="name" innerRadius="65%" outerRadius="90%" paddingAngle={1}>
                  {portfolio.map((item) => <Cell key={item.symbol} fill={item.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="crypto-donut-label">
              <span>Total value</span>
              <strong>$106416</strong>
            </div>
          </div>

          <div className="crypto-portfolio-list">
            {portfolio.map((coin) => (
              <div className="crypto-portfolio-row" key={coin.symbol}>
                <CoinIcon color={coin.color} symbol={coin.symbol} />
                <div className="crypto-portfolio-name">
                  <strong>{coin.name}</strong>
                  <small>{coin.symbol}</small>
                </div>
                <div className="crypto-portfolio-value">
                  <strong>{coin.symbol} {coin.amount}</strong>
                  <small>{coin.price}</small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="crypto-market-column">
          <div className="crypto-summary-grid">
            <div className="crypto-card crypto-summary-card">
              <CircleDollarSign size={23} />
              <div><small>TOTAL INVESTED</small><strong>$2,390.68</strong></div>
              <span className="crypto-gain">↗ 6.24%</span>
            </div>
            <div className="crypto-card crypto-summary-card">
              <TrendingUp size={23} />
              <div><small>TOTAL CHANGE</small><strong>$19,523.25</strong></div>
              <span className="crypto-gain">↗ 3.67%</span>
            </div>
            <div className="crypto-card crypto-summary-card">
              <TrendingUp size={23} />
              <div><small>DAY CHANGE</small><strong>$14,799.44</strong></div>
              <span className="crypto-loss">↘ 4.80%</span>
            </div>
          </div>

          <div className="crypto-card crypto-market-card">
            <div className="crypto-card-heading">
              <h3>Market Graph</h3>
              <div className="crypto-periods">
                {['1H', '7D', '1M', '1Y', 'ALL'].map((item) => (
                  <button className={period === item ? 'selected' : ''} key={item} onClick={() => setPeriod(item)}>{item}</button>
                ))}
              </div>
            </div>
            <div className="crypto-market-info">
              <strong>0.014756</strong>
              <span>$75.69 <b className="crypto-gain">+1.99%</b></span>
              <span>High&nbsp; 0.014578</span>
              <span>Low&nbsp; 0.0176489</span>
              <div><small>Total Balance</small><strong>$72.8k</strong></div>
              <div><small>Profit</small><strong className="crypto-gain">+$49.7k</strong></div>
              <div><small>Loss</small><strong className="crypto-loss">-$23.1k</strong></div>
            </div>
            <div className="crypto-market-chart">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={marketData}>
                  <CartesianGrid stroke="#edf0f2" vertical={false} />
                  <XAxis dataKey="time" tick={{ fontSize: 10 }} />
                  <YAxis domain={['dataMin - 30', 'dataMax + 30']} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="price" stroke="#299cdb" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      <div className="crypto-mini-grid">
        {miniCoins.map((coin) => (
          <div className="crypto-card crypto-mini-card" key={coin.symbol}>
            <div className="crypto-mini-heading">
              <CoinIcon color={coin.color} symbol={coin.symbol} />
              <strong>{coin.name}</strong>
              <MoreHorizontal size={17} />
            </div>
            <div className="crypto-mini-bottom">
              <div><strong>{coin.price}</strong><small className={coin.up ? 'crypto-gain' : 'crypto-loss'}>{coin.change} ({coin.symbol})</small></div>
              <svg viewBox="0 0 100 35" className="crypto-sparkline">
                <path d="M0 28 Q10 30 18 17 T35 22 T52 8 T70 20 T85 12 T100 18" fill="none" stroke={coin.up ? '#0ab39c' : '#f06548'} strokeWidth="2" />
              </svg>
            </div>
          </div>
        ))}
      </div>

      <div className="crypto-main-grid">
        <div className="crypto-card crypto-currencies-card">
          <div className="crypto-card-heading">
            <h3>My Currencies</h3>
            <div className="crypto-table-actions"><button>24H</button><button>Get Report <ChevronDown size={12} /></button></div>
          </div>
          <div className="crypto-table-wrap">
            <table className="crypto-table">
              <thead><tr><th>Coin Name</th><th>Price</th><th>24h Change</th><th>Total Balance</th><th>Total Coin</th><th>Actions</th></tr></thead>
              <tbody>
                {currencies.map((coin) => (
                  <tr key={coin.symbol}>
                    <td><span className="crypto-table-coin"><CoinIcon color={coin.color} symbol={coin.symbol} />{coin.name}</span></td>
                    <td>{coin.price}</td>
                    <td className={coin.up ? 'crypto-gain' : 'crypto-loss'}>{coin.up ? '↗' : '↘'} {coin.change}</td>
                    <td>{coin.balance}</td>
                    <td>{coin.coins}</td>
                    <td><button className="crypto-trade-small" onClick={() => { setCurrency(coin.symbol); setTradeTab('Buy'); }}>Trade</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="crypto-card crypto-trading-card">
          <div className="crypto-card-heading">
            <h3>Trading</h3>
            <div className="crypto-trade-tabs">
              <button className={tradeTab === 'Buy' ? 'active' : ''} onClick={() => { setTradeTab('Buy'); setMessage(''); }}>Buy</button>
              <button className={tradeTab === 'Sell' ? 'active' : ''} onClick={() => { setTradeTab('Sell'); setMessage(''); }}>Sell</button>
            </div>
          </div>
          <div className="crypto-trade-banner">{tradeTab} Coin <span>USD Balance : $12,426.07</span></div>
          <div className="crypto-trade-form">
            <div className="crypto-form-row">
              <label>Currency:
                <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                  {currencies.map((coin) => <option key={coin.symbol} value={coin.symbol}>{coin.symbol}</option>)}
                </select>
              </label>
              <label>Payment Method:
                <select value={payment} onChange={(e) => setPayment(e.target.value)}>
                  <option>Wallet Balance</option><option>Bank Transfer</option><option>Credit Card</option>
                </select>
              </label>
            </div>
            <label>Amount
              <input type="number" min="0" value={amount} onChange={(e) => { setAmount(e.target.value); setMessage(''); }} />
            </label>
            <label>Price
              <input value="2.045585" readOnly />
            </label>
            <label>Total
              <input value={estimatedTotal} readOnly />
            </label>
            <div className="crypto-fees"><span>Transaction Fees (0.05%)</span><strong>$1.08</strong></div>
            <div className="crypto-fees"><span>Minimum Received (2%)</span><strong>$7.85</strong></div>
            <div className="crypto-fees"><span>Estimated Rate</span><strong>1 BTC ~ $34572.00</strong></div>
            {message && <p className="crypto-trade-message">{message}</p>}
            <button className="crypto-submit-trade" onClick={handleTrade}>{tradeTab} Coin</button>
            <small className="crypto-demo-note">Demo preview only — no real transaction is made.</small>
          </div>
        </div>
      </div>

      <div className="crypto-bottom-grid">
        <div className="crypto-card">
          <div className="crypto-card-heading"><h3>Recent Activity</h3><span>SORT BY: Current Week⌄</span></div>
          <div className="crypto-activity-list">
            {activity.map((item, index) => (
              <div className="crypto-activity-row" key={`${item.type}-${index}`}>
                <div className={`crypto-activity-icon ${item.up ? 'up' : 'down'}`}>{item.up ? <ArrowDownRight size={15} /> : <ArrowUpRight size={15} />}</div>
                <div className="crypto-activity-details">
                  {item.date && <small>{item.date}</small>}
                  <strong>{item.type}</strong>
                  <span>{item.detail}</span>
                </div>
                <strong className={item.up ? 'crypto-gain' : 'crypto-loss'}>{item.amount}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="crypto-card">
          <div className="crypto-card-heading"><h3>Top Performers</h3><span>1H&nbsp; 1D&nbsp; 7D&nbsp; 1M</span></div>
          <div className="crypto-performer-list">
            {performers.map((coin) => (
              <div className="crypto-performer-row" key={coin.name}>
                <CoinIcon color={coin.color} symbol={coin.name === 'Bitcoin' ? 'BTC' : coin.name === 'Ethereum' ? 'ETH' : coin.name === 'Binance' ? 'BNB' : coin.name === 'Dogecoin' ? 'DOGE' : coin.name === 'Litecoin' ? 'LTC' : 'AVAX'} />
                <div><strong>{coin.name}</strong><small>{coin.detail}</small></div>
                <div><strong>{coin.price}</strong><small className={coin.up ? 'crypto-gain' : 'crypto-loss'}>{coin.change}</small></div>
              </div>
            ))}
          </div>
        </div>

        <div className="crypto-card">
          <div className="crypto-card-heading"><h3>News Feed</h3><button className="crypto-view-all">View all</button></div>
          <div className="crypto-news-list">
            {news.map((item) => (
              <div className="crypto-news-row" key={item.title}>
                <div className="crypto-news-image"><Newspaper size={22} /></div>
                <div><strong>{item.title}</strong><small>{item.date} &nbsp;•&nbsp; 09:22 AM</small></div>
              </div>
            ))}
          </div>
          <div className="crypto-news-footer">View all News</div>
        </div>
      </div>
    </div>
  );
}

export default Crypto;
