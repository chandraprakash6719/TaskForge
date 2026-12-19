import { useEffect, useState } from "react";

import {
  BrowserRouter,
  NavLink,
  useLocation
} from "react-router-dom";


import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Users,
  Settings,
  Bell,
  Plus,
  Clock,
  CheckCircle2,
  Circle,
  Menu,
  Pencil,
  Trash2,
  X,
  Search
} from "lucide-react";
import "./App.css";

const initialTasks = [
  {
    id: 1,
    title: "Complete React dashboard",
    description: "Finish the TaskForge dashboard UI.",
    category: "Development",
    priority: "High",
    dueDate: "2026-12-22",
    done: false
  },
  {
    id: 2,
    title: "Design login page",
    description: "Create a responsive login interface.",
    category: "UI Design",
    priority: "Medium",
    dueDate: "2026-12-24",
    done: true
  },
  {
    id: 3,
    title: "Build REST API",
    description: "Create the backend task APIs.",
    category: "Backend",
    priority: "High",
    dueDate: "2026-12-26",
    done: false
  },
  {
    id: 4,
    title: "Write project documentation",
    description: "Document project setup and features.",
    category: "Planning",
    priority: "Low",
    dueDate: "",
    done: false
  }
];

const emptyForm = {
  title: "",
  description: "",
  category: "General",
  priority: "Medium",
  dueDate: "",
  assignedTo: ""
};


function CalendarPage({
  tasks,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onToggleTask
}) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(
    new Date().toLocaleDateString("en-CA")
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthName = currentDate.toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric"
  });

  const calendarDays = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
  ];

  function getDateKey(day) {
    const date = new Date(year, month, day);
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  const selectedTasks = tasks.filter(
    task => task.dueDate === selectedDate
  );

  function changeMonth(direction) {
    setCurrentDate(new Date(year, month + direction, 1));
  }

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <div>
          <p className="date">WORKSPACE / CALENDAR</p>
          <h1>Calendar</h1>
          <p className="subtitle">
            Track your tasks and deadlines.
          </p>
        </div>

        <div className="calendar-navigation">
          <button onClick={() => changeMonth(-1)}>‹</button>
          <h2>{monthName}</h2>
          <button onClick={() => changeMonth(1)}>›</button>
        </div>
        <button
  className="primary-btn"
  onClick={() => onAddTask(selectedDate)}
>
  <Plus size={18} />
  Add Task
</button>
      </div>

      <div className="calendar-layout">
        <div className="calendar-card">
          <div className="calendar-grid">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <div className="calendar-weekday" key={day}>
                {day}
              </div>
            ))}

            {calendarDays.map((day, index) => {
              if (!day) {
                return <div className="calendar-empty" key={`empty-${index}`} />;
              }

              const dateKey = getDateKey(day);
              const dayTasks = tasks.filter(
                task => task.dueDate === dateKey
              );

              return (
                <button
                  key={dateKey}
                  className={`calendar-day ${
                    selectedDate === dateKey ? "selected" : ""
                  }`}
                  onClick={() => setSelectedDate(dateKey)}
                >
                  <span>{day}</span>

                  {dayTasks.length > 0 && (
                    <div className="calendar-dots">
                      {dayTasks.slice(0, 3).map(task => (
                        <span
                          key={task.id}
                          className={task.done ? "completed-dot" : "pending-dot"}
                        />
                      ))}
                    </div>
                  )}

                  {dayTasks.length > 0 && (
                    <small>{dayTasks.length} tasks</small>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="calendar-card selected-day-card">
          <h3>
            {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
              "en-IN",
              { day: "numeric", month: "long", year: "numeric" }
            )}
          </h3>

          <p className="subtitle">
            {selectedTasks.length} tasks scheduled
          </p>

          {selectedTasks.length === 0 ? (
            <div className="empty">
              <CalendarDays size={28} />
              <p>No tasks scheduled for this day.</p>
            </div>
          ) : (
            
selectedTasks.map(task => (
  <div className="calendar-task" key={task.id}>
    <div className="calendar-task-info">
      <strong className={task.done ? "completed-text" : ""}>
        {task.title}
      </strong>
      <p>{task.category}</p>

      <span className={`priority ${
        (task.priority || "Medium").toLowerCase()
      }`}>
        {task.priority || "Medium"}
      </span>

      <div className="calendar-task-actions">
        <button onClick={() => onToggleTask(task.id)}>
          {task.done ? "Undo" : "Complete"}
        </button>

        <button onClick={() => onEditTask(task)}>
          Edit
        </button>

        <button onClick={() => onDeleteTask(task.id)}>
          Delete
        </button>
      </div>
    </div>
  </div>
))

          )}
        </div>
      </div>
    </div>
  );
}



function TaskForgeLayout() {
const location = useLocation();
const isTasksPage = location.pathname === "/tasks";
const isCalendarPage = location.pathname === "/calendar";
const isTeamPage = location.pathname === "/team";
  

  // Load tasks from Local Storage when the app starts.
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("taskforge_tasks");
      return savedTasks ? JSON.parse(savedTasks) : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  // Save tasks whenever the task list changes.
  useEffect(() => {
    localStorage.setItem("taskforge_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [newForm, setNewForm] = useState(emptyForm);
  const [editingTask, setEditingTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const initialMembers = [
  {
    id: 1,
    name: "Chandra Prakash",
    email: "chandra@example.com",
    role: "Admin",
    department: "Management"
  },
  {
    id: 2,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    role: "Developer",
    department: "Development"
  },
  {
    id: 3,
    name: "Priya Singh",
    email: "priya@example.com",
    role: "Designer",
    department: "Design"
  }
];

const [members, setMembers] = useState(() => {
  try {
    const saved = localStorage.getItem("taskforge_members");
    return saved ? JSON.parse(saved) : initialMembers;
  } catch {
    return initialMembers;
  }
});

const [memberSearch, setMemberSearch] = useState("");
const [memberModalOpen, setMemberModalOpen] = useState(false);
const [editingMember, setEditingMember] = useState(null);

const emptyMemberForm = {
  name: "",
  email: "",
  role: "Developer",
  department: "Development"
};

const [memberForm, setMemberForm] = useState(emptyMemberForm);

useEffect(() => {
  localStorage.setItem("taskforge_members", JSON.stringify(members));
}, [members]);
const openAddMember = () => {
  setEditingMember(null);
  setMemberForm(emptyMemberForm);
  setMemberModalOpen(true);
};

const openEditMember = (member) => {
  setEditingMember(member);
  setMemberForm({
    name: member.name,
    email: member.email,
    role: member.role,
    department: member.department
  });
  setMemberModalOpen(true);
};

const handleSaveMember = (e) => {
  e.preventDefault();

  if (!memberForm.name.trim() || !memberForm.email.trim()) {
    alert("Please enter member name and email.");
    return;
  }

  const emailExists = members.some(
    (member) =>
      member.email.toLowerCase() === memberForm.email.toLowerCase() &&
      member.id !== editingMember?.id
  );

  if (emailExists) {
    alert("This email is already registered.");
    return;
  }

  if (editingMember) {
    setMembers((prev) =>
      prev.map((member) =>
        member.id === editingMember.id
          ? { ...member, ...memberForm }
          : member
      )
    );
  } else {
    setMembers((prev) => [
      ...prev,
      { id: Date.now(), ...memberForm }
    ]);
  }

  setMemberModalOpen(false);
  setEditingMember(null);
  setMemberForm(emptyMemberForm);
};

const deleteMember = (id) => {
  if (window.confirm("Are you sure you want to delete this member?")) {
    setMembers((prev) => prev.filter((member) => member.id !== id));
  }
};

const filteredMembers = members.filter((member) => {
  const searchText = memberSearch.toLowerCase();

  return (
    member.name.toLowerCase().includes(searchText) ||
    member.email.toLowerCase().includes(searchText) ||
    member.role.toLowerCase().includes(searchText) ||
    member.department.toLowerCase().includes(searchText)
  );
});

  const completed = tasks.filter(task => task.done).length;
  const pending = tasks.length - completed;

  // Open the form for creating a new task.
function openCreateModal(date = "") {
  const validDate = typeof date === "string" ? date : "";

  setEditingTask(null);

  setNewForm({
    ...emptyForm,
    dueDate: validDate
  });

  setIsModalOpen(true);
}

  // Open the form with existing task information.
  function openEditModal(task) {
    setEditingTask(task);
    setNewForm({
      title: task.title,
      description: task.description || "",
      category: task.category || "General",
      priority: task.priority || "Medium",
      dueDate: task.dueDate || "",
      assignedTo: task.assignedTo || ""
    });
    setIsModalOpen(true);
  }

  // Create a task or update an existing task.
  function handleSave(event) {
    event.preventDefault();

    const title = newForm.title.trim();

    if (!title) {
      alert("Please enter a task title.");
      return;
    }

    if (editingTask) {
      setTasks(current =>
        current.map(task =>
          task.id === editingTask.id
            ? { ...task, ...newForm, title }
            : task
        )
      );
    } else {
      const task = {
        id: Date.now(),
        ...newForm,
        title,
        done: false
      };

      setTasks(current => [task, ...current]);
    }

    setIsModalOpen(false);
    setEditingTask(null);
    setNewForm({ ...emptyForm });
  }

  // Delete a task after confirmation.
  function deleteTask(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (confirmed) {
      setTasks(current => current.filter(task => task.id !== id));
    }
  }

  // Mark a task completed or pending.
  function toggleTask(id) {
    setTasks(current =>
      current.map(task =>
        task.id === id
          ? { ...task, done: !task.done }
          : task
      )
    );
  }

  // Search tasks and apply status filters.
  const filteredTasks = tasks.filter(task => {
    const query = search.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(query) ||
      task.category.toLowerCase().includes(query) ||
      (task.description || "").toLowerCase().includes(query);

    const matchesFilter =
  filter === "all" ||
  (filter === "pending" && !task.done) ||
  (filter === "completed" && task.done);

const matchesPriority =
  priorityFilter === "all" ||
  (task.priority || "Medium") === priorityFilter;

return matchesSearch && matchesFilter && matchesPriority;

  });

 const sortedTasks = [...filteredTasks].sort((a, b) => {
  if (sortBy === "newest") {
    return b.id - a.id;
  }

  if (sortBy === "oldest") {
    return a.id - b.id;
  }

  if (sortBy === "dueDate") {
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;
    return new Date(a.dueDate) - new Date(b.dueDate);
  }

  if (sortBy === "priority") {
    const priorityOrder = {
      High: 3,
      Medium: 2,
      Low: 1
    };

    return (
      (priorityOrder[b.priority || "Medium"] || 2) -
      (priorityOrder[a.priority || "Medium"] || 2)
    );
  }

  return 0;
});

function getDueDateStatus(dueDate, done) {
  if (!dueDate || done) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const due = new Date(`${dueDate}T00:00:00`);
  due.setHours(0, 0, 0, 0);

  if (due < today) return "overdue";
  if (due.getTime() === today.getTime()) return "today";

  return "upcoming";
}

  return (
    <div className="app">
      <aside className={`sidebar ${menuOpen ? "show" : ""}`}>
        <div className="brand">
          <div className="brand-icon">T</div>
          <h2>TaskForge<span>.</span></h2>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          <NavLink
  to="/"
  end
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
>
  <LayoutDashboard size={19} /> Dashboard
</NavLink>
          <NavLink
  to="/tasks"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
>
  <CheckSquare size={19} /> My Tasks
</NavLink>
          <NavLink
  to="/calendar"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
>
  <CalendarDays size={19} /> Calendar
</NavLink>
          <NavLink
  to="/team"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
>
  <Users size={19} /> Team
</NavLink>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-link">
            <Settings size={19} /> Settings
          </a>
          <div className="profile">
            <div className="avatar">CP</div>
            <div>
              <h4>Chandra Prakash</h4>
              <p>Free Plan</p>
            </div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            Workspace / <b>Dashboard</b>
          </div>

          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications">
              <Bell />
            </button>
            <div className="avatar">CP</div>
          </div>
        </header>

        <section className="content">
        {isTeamPage && (
  <div className="team-page">
    <div className="team-header">
      <div>
        <p className="subtitle">WORKSPACE</p>
        <h1>Team Management</h1>
        <p>Manage your team members and their roles.</p>
      </div>

      <button className="primary-btn" onClick={openAddMember}>
        <Plus size={18} /> Add Member
      </button>
    </div>

    <div className="team-stats">
      <div className="team-stat-card">
        <p>Total Members</p>
        <h2>{members.length}</h2>
      </div>

      <div className="team-stat-card">
        <p>Developers</p>
        <h2>
          {members.filter((m) => m.role === "Developer").length}
        </h2>
      </div>

      <div className="team-stat-card">
        <p>Designers</p>
        <h2>
          {members.filter((m) => m.role === "Designer").length}
        </h2>
      </div>
    </div>

    <div className="team-overview">
      <h2>Team Workload</h2>
      <p>
        {tasks.filter(task => task.assignedTo).length} assigned tasks ·{" "}
        {tasks.filter(task => !task.assignedTo).length} unassigned tasks
      </p>
    </div>

    <div className="team-toolbar">
      <div className="team-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search members..."
          value={memberSearch}
          onChange={(e) => setMemberSearch(e.target.value)}
        />
      </div>
    </div>

    <div className="team-grid">
      {filteredMembers.length === 0 ? (
        <p>No team members found.</p>
      ) : (
        filteredMembers.map((member) => (
          <div className="member-card" key={member.id}>
            <div className="member-top">
              <div className="member-avatar">
                {member.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <h3>{member.name}</h3>
                <p>{member.email}</p>
              </div>
            </div>

            <span className="member-role">{member.role}</span>

            <p>Department: {member.department}</p>

            <div className="member-task-progress">
              {(() => {
                const memberTasks = tasks.filter(
                  (task) => String(task.assignedTo || "") === String(member.id)
                );
                const doneTasks = memberTasks.filter((task) => task.done).length;
                const progress = memberTasks.length
                  ? Math.round((doneTasks / memberTasks.length) * 100)
                  : 0;

                return (
                  <>
                    <div className="member-task-counts">
                      <span>{memberTasks.length} assigned</span>
                      <span>{doneTasks} completed</span>
                    </div>
                    <div className="member-progress-track">
                      <div
                        className="member-progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <small>{progress}% completion</small>
                  </>
                );
              })()}
            </div>

            <div className="member-actions">
              <button onClick={() => openEditMember(member)}>
                <Pencil size={14} /> Edit
              </button>

              <button onClick={() => deleteMember(member.id)}>
                <Trash2 size={14} /> Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>

    {memberModalOpen && (
      <div className="modal-overlay">
        <div className="modal">
          <div className="modal-header">
            <h2>{editingMember ? "Edit Member" : "Add New Member"}</h2>
            <button
              type="button"
              onClick={() => setMemberModalOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSaveMember}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={memberForm.name}
              onChange={(e) =>
                setMemberForm({ ...memberForm, name: e.target.value })
              }
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter email"
              value={memberForm.email}
              onChange={(e) =>
                setMemberForm({ ...memberForm, email: e.target.value })
              }
              required
            />

            <label>Role</label>
            <select
              value={memberForm.role}
              onChange={(e) =>
                setMemberForm({ ...memberForm, role: e.target.value })
              }
            >
              <option value="Admin">Admin</option>
              <option value="Developer">Developer</option>
              <option value="Designer">Designer</option>
              <option value="Manager">Manager</option>
            </select>

            <label>Department</label>
            <select
              value={memberForm.department}
              onChange={(e) =>
                setMemberForm({
                  ...memberForm,
                  department: e.target.value
                })
              }
            >
              <option value="Management">Management</option>
              <option value="Development">Development</option>
              <option value="Design">Design</option>
              <option value="Marketing">Marketing</option>
              <option value="Operations">Operations</option>
            </select>

            <button type="submit" className="primary-btn">
              {editingMember ? "Save Changes" : "Add Member"}
            </button>
          </form>
        </div>
      </div>
    )}
  </div>
)}
          {!isTasksPage && !isCalendarPage && !isTeamPage && (
  <div className="welcome">
            <div>
              <p className="date">TASK MANAGEMENT WORKSPACE</p>
              <h1>Welcome back, Chandra 👋</h1>
              <p className="subtitle">
                Organize your work and achieve your goals.
              </p>
            </div>

            <button className="primary-btn" onClick={openCreateModal}>
              <Plus size={19} /> Create Task
            </button>
          </div>
        )}

          {/* Statistics */}
          {!isTasksPage && !isCalendarPage && !isTeamPage && (
  <div className="stats">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Tasks</span>
                <CheckSquare className="stat-icon purple" />
              </div>
              <h2>{tasks.length}</h2>
              <p>All your tasks</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Completed</span>
                <CheckCircle2 className="stat-icon green" />
              </div>
              <h2>{completed}</h2>
              <p>Tasks finished</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Pending</span>
                <Clock className="stat-icon orange" />
              </div>
              <h2>{pending}</h2>
              <p>Tasks remaining</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Progress</span>
                <LayoutDashboard className="stat-icon blue" />
              </div>
              <h2>
                {tasks.length
                  ? Math.round((completed / tasks.length) * 100)
                  : 0}%
              </h2>
              <p>Overall completion</p>
            </div>
          </div>
          )}
          {isTasksPage && (
  <div className="page-heading">
    <div>
      <p className="date">WORKSPACE / TASKS</p>
      <h1>My Tasks</h1>
      <p className="subtitle">
        Manage all your tasks in one place.
      </p>
    </div>

    <button className="primary-btn" onClick={openCreateModal}>
      <Plus size={19} /> Create Task
    </button>
  </div>
)}


          {/* Task management */}
          {isCalendarPage && (
  <CalendarPage
  tasks={tasks}
  onAddTask={openCreateModal}
  onEditTask={openEditModal}
  onDeleteTask={deleteTask}
  onToggleTask={toggleTask}
/>
)}
          {!isCalendarPage && !isTeamPage && (
          <div className="task-section">
            <div className="section-heading">
              <div>
                <h2>My Tasks</h2>
                <p>Manage, search and track your daily work.</p>
              </div>
              <span className="task-count">
                {filteredTasks.length} tasks
              </span>
            </div>

            <div className="task-tools">

              <div className="search-box">
                <Search size={19} />
                <input
                  type="text"
                  placeholder="Search tasks..."
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                />
                {search && (
                  <button
                    className="clear-search"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="filter-tabs">
                <button
                  className={filter === "all" ? "filter-btn selected" : "filter-btn"}
                  onClick={() => setFilter("all")}
                >
                  All ({tasks.length})
                </button>
                <button
                  className={filter === "pending" ? "filter-btn selected" : "filter-btn"}
                  onClick={() => setFilter("pending")}
                >
                  Pending ({pending})
                </button>
                <button
                  className={filter === "completed" ? "filter-btn selected" : "filter-btn"}
                  onClick={() => setFilter("completed")}
                >
                  Completed ({completed})
                </button>
              </div>
              <div className="sort-box">
  <label htmlFor="sort-tasks">Sort By:</label>

  <select
    id="sort-tasks"
    value={sortBy}
    onChange={event => setSortBy(event.target.value)}
  >
    <option value="newest">Newest First</option>
    <option value="oldest">Oldest First</option>
    <option value="dueDate">Due Date</option>
    <option value="priority">Priority</option>
  </select>
</div>
<div className="priority-filter">
  <label htmlFor="priority-filter">Priority:</label>

  <select
    id="priority-filter"
    value={priorityFilter}
    onChange={event => setPriorityFilter(event.target.value)}
  >
    <option value="all">All Priorities</option>
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
  </select>
</div>
            </div>

            <div className="task-list">
              {sortedTasks.map(task => (
                <div className="task-row" key={task.id}>
                  <button
                    className={`check-btn ${task.done ? "checked" : ""}`}
                    onClick={() => toggleTask(task.id)}
                    aria-label="Toggle task completion"
                  >
                    {task.done
                      ? <CheckCircle2 size={21} />
                      : <Circle size={21} />}
                  </button>

                  <div className="task-info">
                    <h4 className={task.done ? "completed-text" : ""}>
                      {task.title}
                    </h4>
                    <p>
                      {task.category}
                      {task.dueDate && (
  <>
    · Due {new Date(
      `${task.dueDate}T00:00:00`
    ).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short"
    })}
  </>
)}
                    </p>
                    {getDueDateStatus(task.dueDate, task.done) && (
  <span className={`due-badge ${getDueDateStatus(task.dueDate, task.done)}`}>
    {getDueDateStatus(task.dueDate, task.done) === "overdue"
      ? "Overdue"
      : getDueDateStatus(task.dueDate, task.done) === "today"
      ? "Due Today"
      : "Upcoming"}
  </span>
)}
                    {task.assignedTo && (
                      <p className="task-assignee">
                        Assigned to: {
                          members.find(
                            member => String(member.id) === String(task.assignedTo)
                          )?.name || "Former team member"
                        }
                      </p>
                    )}
                    {task.description && (
                      <p className="task-description">
                        {task.description}
                      </p>
                    )}
                  </div>

                  <span className={`priority ${(task.priority || "Medium").toLowerCase()}`}>
  {task.priority || "Medium"}
</span>

                  <div className="task-actions">
                    <button
                      className="action-btn edit-btn"
                      onClick={() => openEditModal(task)}
                      title="Edit task"
                      aria-label="Edit task"
                    >
                      <Pencil size={17} />
                    </button>
                    <button
                      className="action-btn delete-btn"
                      onClick={() => deleteTask(task.id)}
                      title="Delete task"
                      aria-label="Delete task"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </div>
              ))}

              {filteredTasks.length === 0 && (
                <div className="empty">
                  <Search size={28} />
                  <h3>No tasks found</h3>
                  <p>Try another search or change your filter.</p>
                </div>
              )}
            </div>
          </div>
          )}

          <footer>
            © 2026 TaskForge. Built to get things done.
          </footer>
        </section>
      </main>

      {/* Create / Edit Task Modal */}
      {isModalOpen && (
        <div
          className="modal-backdrop"
          onMouseDown={event => {
            if (event.target === event.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div className="task-modal">
            <div className="modal-heading">
              <div>
                <h2>{editingTask ? "Edit Task" : "Create New Task"}</h2>
                <p>
                  {editingTask
                    ? "Update your task details."
                    : "Add a new task to your workspace."}
                </p>
              </div>

              <button
                className="modal-close"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close modal"
              >
                <X />
              </button>
            </div>

            <form onSubmit={handleSave}>
              <label htmlFor="task-title">Task Title *</label>
              <input
                id="task-title"
                type="text"
                placeholder="Enter task title"
                value={newForm.title}
                onChange={event =>
                  setNewForm({ ...newForm, title: event.target.value })
                }
                maxLength={100}
                required
              />

              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                placeholder="Describe your task..."
                rows={3}
                value={newForm.description}
                onChange={event =>
                  setNewForm({
                    ...newForm,
                    description: event.target.value
                  })
                }
              />

              <div className="form-grid">
                <div>
                  <label htmlFor="task-category">Category</label>
                  <select
                    id="task-category"
                    value={newForm.category}
                    onChange={event =>
                      setNewForm({
                        ...newForm,
                        category: event.target.value
                      })
                    }
                  >
                    <option>General</option>
                    <option>Development</option>
                    <option>UI Design</option>
                    <option>Backend</option>
                    <option>Planning</option>
                    <option>Personal</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="task-priority">Priority</label>
                  <select
                    id="task-priority"
                    value={newForm.priority}
                    onChange={event =>
                      setNewForm({
                        ...newForm,
                        priority: event.target.value
                      })
                    }
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>

              <label htmlFor="task-assignee">Assign To</label>
              <select
                id="task-assignee"
                value={newForm.assignedTo}
                onChange={event =>
                  setNewForm({
                    ...newForm,
                    assignedTo: event.target.value
                  })
                }
              >
                <option value="">Unassigned</option>
                {members.map(member => (
                  <option key={member.id} value={String(member.id)}>
                    {member.name} ({member.role})
                  </option>
                ))}
              </select>

              <label htmlFor="task-date">Due Date</label>
              <input
                id="task-date"
                type="date"
                value={newForm.dueDate}
                onChange={event =>
                  setNewForm({
                    ...newForm,
                    dueDate: event.target.value
                  })
                }
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-btn">
                  {editingTask ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <TaskForgeLayout />
    </BrowserRouter>
  );
}
