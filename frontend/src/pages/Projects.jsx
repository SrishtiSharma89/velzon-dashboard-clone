
import { useState } from 'react';
import {
  CalendarDays, Download, Clock3, FolderKanban, Users,
  CheckCircle2, Circle, MoreHorizontal, ChevronDown,
  Plus, ArrowUpRight, ClipboardList,
} from 'lucide-react';
import './Projects.css';

const schedules = [
  { day: '09', title: 'Development planning', company: 'iTest Factory', time: '9:20 am' },
  { day: '12', title: 'Design new UI and check sales', company: 'Meta4Systems', time: '11:30 am' },
  { day: '25', title: 'Weekly catch-up', company: 'Nesta Technologies', time: '02:00 pm' },
  { day: '27', title: 'James Bangs (Client) Meeting', company: 'Nesta Technologies', time: '03:45 pm' },
];

const projects = [
  { name: 'Brand Logo Design', lead: 'Donald Risher', initials: 'DR', color: '#405189', progress: 53, assignees: ['DR', 'JB', 'CA'], status: 'Inprogress', due: '06 Sep 2021' },
  { name: 'Redesign - Landing Page', lead: 'Prezy William', initials: 'PW', color: '#f06548', progress: 0, assignees: ['PW', 'SD'], status: 'Pending', due: '13 Nov 2021' },
  { name: 'Multipurpose Landing Template', lead: 'Boonie Hoynas', initials: 'BH', color: '#0ab39c', progress: 100, assignees: ['BH', 'MA'], status: 'Completed', due: '26 Nov 2021' },
  { name: 'Chat Application', lead: 'Pauline Moll', initials: 'PM', color: '#299cdb', progress: 64, assignees: ['PM'], status: 'Progress', due: '15 Dec 2021' },
  { name: 'Create Wireframe', lead: 'James Bangs', initials: 'JB', color: '#f7b84b', progress: 77, assignees: ['JB', 'DR', 'PW'], status: 'Progress', due: '21 Dec 2021' },
];

const initialTasks = [
  { name: 'Create new Admin Template', due: '03 Nov 2021', status: 'Completed', checked: true },
  { name: 'Marketing Coordinator', due: '17 Nov 2021', status: 'Progress', checked: false },
  { name: 'Administrative Analyst', due: '26 Nov 2021', status: 'Completed', checked: true },
  { name: 'E-commerce Landing Page', due: '10 Dec 2021', status: 'Pending', checked: false },
  { name: 'UI/UX Design', due: '22 Dec 2021', status: 'Progress', checked: false },
  { name: 'Projects Design', due: '31 Dec 2021', status: 'Pending', checked: false },
];

const team = [
  { name: 'Donald Risher', role: 'Product Manager', hours: 110, tasks: 258, color: '#405189' },
  { name: 'Jansh Brown', role: 'Lead Developer', hours: 83, tasks: 105, color: '#299cdb' },
  { name: 'Carroll Adams', role: 'Lead Designer', hours: 58, tasks: 75, color: '#0ab39c' },
  { name: 'William Pinto', role: 'UI/UX Designer', hours: 96, tasks: 85, color: '#f06548' },
  { name: 'Garry Fournier', role: 'Web Designer', hours: 76, tasks: 69, color: '#f7b84b' },
  { name: 'Susan Denton', role: 'Lead Designer', hours: 123, tasks: 658, color: '#6f42c1' },
  { name: 'Joseph Jackson', role: 'React Developer', hours: 117, tasks: 125, color: '#0ab39c' },
];

const statusItems = [
  { name: 'Completed', count: 125, hours: '15870 hrs', color: '#0ab39c' },
  { name: 'In Progress', count: 42, hours: '243 hrs', color: '#299cdb' },
  { name: 'Yet to Start', count: 58, hours: '~2050 hrs', color: '#f7b84b' },
  { name: 'Cancelled', count: 89, hours: '~900 hrs', color: '#f06548' },
];

function Avatar({ initials, color }) {
  return <span className="project-avatar" style={{ background: color }}>{initials}</span>;
}

function Projects() {
  const [overviewPeriod, setOverviewPeriod] = useState('ALL');
  const [taskFilter, setTaskFilter] = useState('All Tasks');
  const [tasks, setTasks] = useState(initialTasks);
  const [showAllTasks, setShowAllTasks] = useState(false);
  const [teamPeriod, setTeamPeriod] = useState('Last 30 Days');
  const [statusPeriod, setStatusPeriod] = useState('All Time');

  const filteredTasks = tasks.filter((task) => {
    if (taskFilter === 'All Tasks') return true;
    if (taskFilter === 'Completed') return task.status === 'Completed';
    if (taskFilter === 'Inprogress') return task.status === 'Progress';
    return task.status === 'Pending';
  });

  const toggleTask = (index) => {
    setTasks((current) =>
      current.map((task, i) => {
        if (i !== index) return task;
        const checked = !task.checked;
        return { ...task, checked, status: checked ? 'Completed' : 'Progress' };
      })
    );
  };

  const exportProjects = () => {
    const rows = [
      ['Project Name', 'Project Lead', 'Progress', 'Status', 'Due Date'],
      ...projects.map((p) => [p.name, p.lead, `${p.progress}%`, p.status, p.due]),
    ];
    const csv = rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'active-projects.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="projects-page">
      <div className="projects-page-heading">
        <h2>Projects</h2>
        <span>Dashboards <b>›</b> Projects</span>
      </div>

      <div className="project-stat-grid">
        <div className="project-stat-card">
          <div className="project-stat-icon purple"><FolderKanban /></div>
          <div><p>Active Projects</p><h2>0</h2><small className="project-positive">↗ 5.02%</small><span>Projects this month</span></div>
        </div>
        <div className="project-stat-card">
          <div className="project-stat-icon blue"><Users /></div>
          <div><p>New Leads</p><h2>0</h2><small className="project-positive">↗ 3.58%</small><span>Leads this month</span></div>
        </div>
        <div className="project-stat-card">
          <div className="project-stat-icon orange"><Clock3 /></div>
          <div><p>Total Hours</p><h2>0 h 0 m</h2><small className="project-positive">↗ 10.35%</small><span>Work this month</span></div>
        </div>
      </div>

      <div className="project-overview-card project-panel">
        <div className="project-panel-heading">
          <h3>Projects Overview</h3>
          <div className="project-filter-buttons">
            {['ALL', '1M', '6M', '1Y'].map((period) => (
              <button key={period} className={overviewPeriod === period ? 'active' : ''} onClick={() => setOverviewPeriod(period)}>{period}</button>
            ))}
          </div>
        </div>
        <div className="project-overview-metrics">
          <div><span>Number of Projects</span><strong>0</strong><small className="project-positive">Total projects</small></div>
          <div><span>Active Projects</span><strong>0</strong><small>Currently active</small></div>
          <div><span>Revenue</span><strong>$0 k</strong><small>Project revenue</small></div>
          <div><span>Working Hours</span><strong>0 h</strong><small>Total hours</small></div>
        </div>
      </div>

      <div className="project-schedule-card project-panel">
        <div className="project-panel-heading">
          <h3>Upcoming Schedules</h3>
          <button className="project-icon-button"><CalendarDays size={17} /></button>
        </div>
        <div className="project-schedule-list">
          {schedules.map((event) => (
            <div className="project-schedule-row" key={event.day}>
              <div className="project-date-box"><strong>{event.day}</strong><span>DEC</span></div>
              <div className="project-schedule-details"><strong>{event.title}</strong><span>{event.company}</span></div>
              <small>{event.time}</small>
            </div>
          ))}
        </div>
        <button className="project-text-link">View all Events</button>
      </div>

      <div className="project-active-card project-panel">
        <div className="project-panel-heading">
          <h3>Active Projects</h3>
          <button className="project-export-button" onClick={exportProjects}><Download size={14} /> Export Report</button>
        </div>
        <div className="project-table-wrap">
          <table className="project-table">
            <thead><tr><th>Project Name</th><th>Project Lead</th><th>Progress</th><th>Assignee</th><th>Status</th><th>Due Date</th></tr></thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.name}>
                  <td><strong>{project.name}</strong></td>
                  <td><span className="project-lead"><Avatar initials={project.initials} color={project.color} />{project.lead}</span></td>
                  <td><div className="project-progress-cell"><div className="project-progress-track"><span style={{ width: `${project.progress}%` }} /></div><small>{project.progress}%</small></div></td>
                  <td><div className="project-assignees">{project.assignees.map((person, i) => <Avatar key={`${person}-${i}`} initials={person} color={['#405189', '#299cdb', '#0ab39c'][i % 3]} />)}</div></td>
                  <td><span className={`project-status ${project.status.toLowerCase()}`}>{project.status}</span></td>
                  <td>{project.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="project-table-footer"><span>Showing 5 of 25 Results</span><div><button>‹</button><button className="active">1</button><button>2</button><button>3</button><button>›</button></div></div>
      </div>

      <div className="project-tasks-card project-panel">
        <div className="project-panel-heading">
          <h3>My Tasks</h3>
          <button className="project-icon-button"><MoreHorizontal size={18} /></button>
        </div>
        <div className="project-task-tabs">
          {['All Tasks', 'Completed', 'Inprogress', 'Pending'].map((filter) => (
            <button key={filter} className={taskFilter === filter ? 'active' : ''} onClick={() => setTaskFilter(filter)}>{filter}</button>
          ))}
        </div>
        <div className="project-task-list">
          {filteredTasks.slice(0, showAllTasks ? undefined : 5).map((task) => {
            const originalIndex = tasks.indexOf(task);
            return (
              <div className="project-task-row" key={task.name}>
                <label><input type="checkbox" checked={task.checked} onChange={() => toggleTask(originalIndex)} /><span>{task.name}</span></label>
                <small>{task.due}</small>
                <span className={`project-status ${task.status.toLowerCase()}`}>{task.status}</span>
              </div>
            );
          })}
          {filteredTasks.length === 0 && <p className="project-empty">No tasks in this category.</p>}
        </div>
        <button className="project-text-link" onClick={() => setShowAllTasks(!showAllTasks)}>{showAllTasks ? 'Show Less' : 'Load More'}</button>
      </div>

      <div className="project-team-card project-panel">
        <div className="project-panel-heading">
          <h3>Team Members</h3>
          <select value={teamPeriod} onChange={(e) => setTeamPeriod(e.target.value)}>
            {['Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'This Month', 'Last Month'].map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div className="project-team-table-wrap">
          <table className="project-table">
            <thead><tr><th>Member</th><th>Hours</th><th>Tasks</th><th>Status</th></tr></thead>
            <tbody>
              {team.map((member) => (
                <tr key={member.name}>
                  <td><span className="project-team-person"><Avatar initials={member.name.split(' ').map((n) => n[0]).join('')} color={member.color} /><span><strong>{member.name}</strong><small>{member.role}</small></span></span></td>
                  <td><strong>{member.hours}h : 150h</strong><div className="project-progress-track"><span style={{ width: `${member.hours / 150 * 100}%` }} /></div></td>
                  <td>{member.tasks}</td>
                  <td><span className="project-team-status">Active</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="project-status-card project-panel">
        <div className="project-panel-heading">
          <h3>Projects Status</h3>
          <select value={statusPeriod} onChange={(e) => setStatusPeriod(e.target.value)}>
            {['All Time', 'Last 7 Days', 'Last 30 Days', 'Last 90 Days'].map((p) => <option key={p}>{p}</option>)}
          </select>
        </div>
        <div className="project-total-status"><strong>258</strong><span>Total Projects</span><small className="project-positive">+3 New</small></div>
        <div className="project-status-list">
          {statusItems.map((item) => (
            <div className="project-status-row" key={item.name}>
              <span className="project-status-dot" style={{ background: item.color }} />
              <div><strong>{item.name}</strong><small>{item.count} Projects · {item.hours}</small></div>
              <strong>{Math.round(item.count / 314 * 100)}%</strong>
            </div>
          ))}
        </div>
        <div className="project-status-bar">
          {statusItems.map((item) => <span key={item.name} style={{ width: `${item.count / 314 * 100}%`, background: item.color }} />)}
        </div>
      </div>
    </div>
  );
}

export default Projects;
