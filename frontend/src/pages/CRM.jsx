
import { useState } from 'react';
import {
  Rocket, Coins, Activity, Trophy, HeartHandshake,
  ArrowUpRight, ArrowDownRight, Settings, Plus,
  MoreVertical, CalendarDays, ChevronDown, Check,
} from 'lucide-react';

import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, LineChart, Line,
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';

import './CRM.css';

const stats = [
  { title: 'CAMPAIGN SENT', value: '197', icon: Rocket, up: true },
  { title: 'ANNUAL PROFIT', value: '$489.4k', icon: Coins, up: true },
  { title: 'LEAD CONVERSATION', value: '32.89%', icon: Activity, up: false },
  { title: 'DAILY AVERAGE INCOME', value: '$1,596.5', icon: Trophy, up: true },
  { title: 'ANNUAL DEALS', value: '2,659', icon: HeartHandshake, up: false },
];

const forecastData = [
  { year: '2016', goal: 5, pending: 2, revenue: 1 },
  { year: '2017', goal: 8, pending: 4, revenue: 2 },
  { year: '2018', goal: 6, pending: 3, revenue: 2 },
  { year: '2019', goal: 9, pending: 5, revenue: 3 },
  { year: '2020', goal: 7, pending: 4, revenue: 2 },
  { year: '2021', goal: 10, pending: 6, revenue: 3 },
];

const dealTypeData = [
  { subject: '2016', pending: 80, won: 65, loss: 35 },
  { subject: '2017', pending: 70, won: 80, loss: 45 },
  { subject: '2018', pending: 65, won: 75, loss: 40 },
  { subject: '2019', pending: 90, won: 60, loss: 50 },
  { subject: '2020', pending: 75, won: 85, loss: 30 },
  { subject: '2021', pending: 85, won: 70, loss: 55 },
];

const balanceData = [
  { month: 'Jan', revenue: 35, expenses: 25 },
  { month: 'Feb', revenue: 38, expenses: 28 },
  { month: 'Mar', revenue: 37, expenses: 29 },
  { month: 'Apr', revenue: 42, expenses: 30 },
  { month: 'May', revenue: 45, expenses: 32 },
  { month: 'Jun', revenue: 44, expenses: 34 },
  { month: 'Jul', revenue: 55, expenses: 37 },
  { month: 'Aug', revenue: 60, expenses: 40 },
  { month: 'Sep', revenue: 63, expenses: 42 },
  { month: 'Oct', revenue: 68, expenses: 45 },
  { month: 'Nov', revenue: 75, expenses: 48 },
  { month: 'Dec', revenue: 80, expenses: 50 },
];

const deals = [
  { name: 'Absternet LLC', date: 'Sep 20, 2021', rep: 'Donald Risher', status: 'Deal Won', value: '$100.1K' },
  { name: 'Raitech Soft', date: 'Sep 23, 2021', rep: 'Sofia Cunha', status: 'Intro Call', value: '$150K' },
  { name: 'William PVT', date: 'Sep 27, 2021', rep: 'Luis Rocha', status: 'Stuck', value: '$78.18K' },
  { name: 'Louisee LLP', date: 'Sep 30, 2021', rep: 'Vitoria Rodrigues', status: 'Deal Won', value: '$180K' },
  { name: 'Apple Inc.', date: 'Sep 30, 2021', rep: 'Vitoria Rodrigues', status: 'New Lead', value: '$78.9K' },
];

const initialTasks = [
  'Review and make sure nothing slips through cracks',
  'Send meeting invites for sales upcampaign',
  'Weekly closed sales won checking with sales team',
  'Add notes that can be viewed from the individual view',
  'Move stuff to another page',
];

const activities = [
  { day: '25', weekday: 'Tue', time: '12:00am - 03:30pm', title: 'Meeting for campaign with sales team', people: '5' },
  { day: '20', weekday: 'Wed', time: '02:00pm - 03:45pm', title: 'Adding a new event with attachments', people: '3' },
  { day: '17', weekday: 'Wed', time: '04:30pm - 07:15pm', title: 'Create new project Bundling Product', people: '4' },
  { day: '12', weekday: 'Tue', time: '10:30am - 01:15pm', title: 'Weekly closed sales won checking with sales team', people: '9' },
];

const closingDeals = [
  { name: 'Acme Inc Install', rep: 'Donald Risher', amount: '$96k', date: 'Today' },
  { name: 'Save lots Stores', rep: 'Jansh Brown', amount: '$55.7k', date: '30 Dec 2021' },
  { name: 'William PVT', rep: 'Ayaan Hudda', amount: '$102k', date: '25 Nov 2021' },
  { name: 'Raitech Soft', rep: 'Julia William', amount: '$89.5k', date: '20 Sep 2021' },
  { name: 'Absternet LLC', rep: 'Vitoria Rodrigues', amount: '$89.5k', date: '20 Sep 2021' },
];

function CRM() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState('');
  const [showTaskInput, setShowTaskInput] = useState(false);

  const toggleTask = (index) => {
    setTasks((current) =>
      current.map((task, i) =>
        i === index && typeof task === 'object'
          ? { ...task, done: !task.done }
          : i === index
            ? { title: task, done: true }
            : task
      )
    );
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((current) => [...current, { title: newTask.trim(), done: false }]);
    setNewTask('');
    setShowTaskInput(false);
  };

  const completedTasks = tasks.filter(
    (task) => typeof task === 'object' && task.done
  ).length;

  return (
    <div className="crm-page">

      <div className="crm-heading">
        <h2>CRM</h2>
      </div>

      {/* KPI cards */}
      <div className="crm-stats">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div className="crm-stat-card" key={item.title}>
              <div className="crm-stat-title">
                <span>{item.title}</span>
                <span className={item.up ? 'crm-stat-up' : 'crm-stat-down'}>
                  {item.up ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
                </span>
              </div>
              <div className="crm-stat-content">
                <Icon size={29} className="crm-stat-icon" />
                <h3>{item.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="crm-chart-grid">

        <div className="crm-card crm-forecast-card">
          <div className="crm-card-header">
            <h3>Sales Forecast</h3>
            <span>SORT BY: <b>Nov 2021</b>⌄</span>
          </div>
          <div className="crm-chart-area">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={forecastData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Bar dataKey="goal" fill="#405189" name="Goal" />
                <Bar dataKey="pending" fill="#0ab39c" name="Pending Forecast" />
                <Bar dataKey="revenue" fill="#f7b84b" name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="crm-chart-note">Total Forecasted Value</div>
          <div className="crm-legend">
            <span><i className="crm-blue" /> Goal</span>
            <span><i className="crm-green" /> Pending Forecast</span>
            <span><i className="crm-yellow" /> Revenue</span>
          </div>
        </div>

        <div className="crm-card crm-deal-chart-card">
          <div className="crm-card-header">
            <h3>Deal Type</h3>
            <span>SORT BY: <b>Monthly</b>⌄</span>
          </div>
          <div className="crm-radar-area">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={dealTypeData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis tick={{ fontSize: 9 }} />
                <Radar dataKey="pending" stroke="#f7b84b" fill="#f7b84b" fillOpacity={0.12} />
                <Radar dataKey="won" stroke="#0ab39c" fill="#0ab39c" fillOpacity={0.1} />
                <Radar dataKey="loss" stroke="#f06548" fill="#f06548" fillOpacity={0.08} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="crm-legend">
            <span><i className="crm-yellow" /> Pending</span>
            <span><i className="crm-red" /> Loss</span>
            <span><i className="crm-green" /> Won</span>
          </div>
        </div>

        <div className="crm-card crm-balance-card">
          <div className="crm-card-header">
            <h3>Balance Overview</h3>
            <span>SORT BY: <b>Current Year</b>⌄</span>
          </div>
          <div className="crm-balance-summary">
            <div><strong>$584k</strong><span>Revenue</span></div>
            <div><strong>$497k</strong><span>Expenses</span></div>
            <div><strong>3.6%</strong><span>Profit Ratio</span></div>
          </div>
          <div className="crm-balance-chart">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={balanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Line type="monotone" dataKey="revenue" stroke="#0ab39c" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="expenses" stroke="#f06548" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="crm-legend">
            <span><i className="crm-green" /> Revenue</span>
            <span><i className="crm-red" /> Expenses</span>
          </div>
        </div>

      </div>

      {/* Deals and Tasks */}
      <div className="crm-content-grid">

        <div className="crm-card crm-deals-card">
          <div className="crm-card-header">
            <h3>Deals Status</h3>
            <span>02 Nov 2021 to 31 Dec 2021⌄</span>
          </div>
          <div className="crm-table-wrap">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Last Contacted</th>
                  <th>Sales Representative</th>
                  <th>Status</th>
                  <th>Deal Value</th>
                </tr>
              </thead>
              <tbody>
                {deals.map((deal) => (
                  <tr key={deal.name}>
                    <td>{deal.name}</td>
                    <td>{deal.date}</td>
                    <td>{deal.rep}</td>
                    <td>
                      <span className={`crm-status ${deal.status.toLowerCase().replace(' ', '-')}`}>
                        {deal.status}
                      </span>
                    </td>
                    <td>{deal.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="crm-card crm-tasks-card">
          <div className="crm-card-header">
            <h3>My Tasks</h3>
            <span><Settings size={13} /> Settings</span>
          </div>
          <div className="crm-task-toolbar">
            <span>{Math.max(0, tasks.length - completedTasks)} of {tasks.length} remaining</span>
            <button onClick={() => setShowTaskInput(!showTaskInput)}>
              <Plus size={13} /> Add Task
            </button>
          </div>
          {showTaskInput && (
            <div className="crm-add-task">
              <input
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTask()}
                placeholder="Enter a task..."
              />
              <button onClick={addTask}>Add</button>
            </div>
          )}
          <div className="crm-task-list">
            {tasks.map((task, index) => {
              const done = typeof task === 'object' && task.done;
              const label = typeof task === 'object' ? task.title : task;
              return (
                <label className={`crm-task ${done ? 'task-done' : ''}`} key={`${label}-${index}`}>
                  <input type="checkbox" checked={!!done} onChange={() => toggleTask(index)} />
                  <span>{label}</span>
                  <small>{index % 2 === 0 ? '15 Sep, 2021' : '20 Sep, 2021'}</small>
                </label>
              );
            })}
          </div>
        </div>

      </div>

      {/* Activities and Closing Deals */}
      <div className="crm-content-grid crm-bottom-grid">

        <div className="crm-card">
          <div className="crm-card-header">
            <h3>Upcoming Activities</h3>
            <MoreVertical size={18} />
          </div>
          <div className="crm-activity-list">
            {activities.map((activity) => (
              <div className="crm-activity" key={activity.day}>
                <div className="crm-activity-date">
                  <strong>{activity.day}</strong>
                  <span>{activity.weekday}</span>
                </div>
                <div className="crm-activity-info">
                  <span>{activity.time}</span>
                  <strong>{activity.title}</strong>
                </div>
                <div className="crm-activity-count">{activity.people}</div>
              </div>
            ))}
          </div>
          <div className="crm-results-note">Showing 4 of 125 Results</div>
        </div>

        <div className="crm-card crm-closing-card">
          <div className="crm-card-header">
            <h3>Closing Deals</h3>
            <button className="crm-select-button">
              Closed Deals <ChevronDown size={14} />
            </button>
          </div>
          <div className="crm-table-wrap">
            <table className="crm-table">
              <thead>
                <tr>
                  <th>Deal Name</th>
                  <th>Sales Rep</th>
                  <th>Amount</th>
                  <th>Close Date</th>
                </tr>
              </thead>
              <tbody>
                {closingDeals.map((deal) => (
                  <tr key={deal.name}>
                    <td>{deal.name}</td>
                    <td>{deal.rep}</td>
                    <td>{deal.amount}</td>
                    <td>{deal.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}

export default CRM;
