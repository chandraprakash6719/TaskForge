import { useEffect, useState } from "react";
import axios from "axios";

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
  Search,
  Activity
} from "lucide-react";
import "./App.css";

const API_URL = "https://taskforge-u4aa.onrender.com/api/tasks";
const MEMBERS_API_URL = "https://taskforge-u4aa.onrender.com/api/members";
const AUTH_API_URL = "https://taskforge-u4aa.onrender.com/api/auth";
const NOTIFICATIONS_API_URL = "https://taskforge-u4aa.onrender.com/api/notifications";
const ACTIVITIES_API_URL = "https://taskforge-u4aa.onrender.com/api/activities";

function normalizeTask(task) {
  return {
    ...task,
    id: task._id || task.id,
    dueDate: task.dueDate ? String(task.dueDate).slice(0, 10) : "",
    assignedTo: task.assignedTo || "",
    priority: task.priority || "Medium",
    done: Boolean(task.done)
  };
}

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


function AuthScreen({ onAuthenticated }) {
  const [isRegister, setIsRegister] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (isRegister && form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = isRegister ? "register" : "login";

      const response = await axios.post(
        `${AUTH_API_URL}/${endpoint}`,
        form
      );

      onAuthenticated(response.data);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-decoration auth-decoration-one" />
      <div className="auth-decoration auth-decoration-two" />

      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">T</div>
          <h1>TaskForge<span>.</span></h1>
        </div>

        <div className="auth-heading">
          <p className="auth-eyebrow">YOUR PRODUCTIVITY WORKSPACE</p>
          <h2>{isRegister ? "Create your account" : "Welcome back!"}</h2>
          <p>
            {isRegister
              ? "Start organizing your work with TaskForge."
              : "Sign in to continue to your workspace."}
          </p>
        </div>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegister && (
            <div className="auth-field">
              <label htmlFor="auth-name">Full Name</label>
              <input
                id="auth-name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />
            </div>
          )}

          <div className="auth-field">
            <label htmlFor="auth-email">Email Address</label>
            <input
              id="auth-email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>

            <div className="auth-password-wrap">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) =>
                  setForm({ ...form, password: e.target.value })
                }
                minLength={8}
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            className="auth-submit"
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isRegister
              ? "Create Account"
              : "Sign In"}
          </button>
        </form>

        <div className="auth-switch">
          {isRegister
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsRegister(!isRegister);
              setError("");
              setForm({ name: "", email: "", password: "" });
            }}
          >
            {isRegister ? "Sign In" : "Create Account"}
          </button>
        </div>

        <p className="auth-footer">
          Secure authentication powered by TaskForge.
        </p>
      </div>
    </div>
  );
}


function TaskForgeLayout({ currentUser, onLogout }) {
  const location = useLocation();
const isActivityPage = location.pathname === "/activity";  
const isSettingsPage = location.pathname === "/settings";
console.log("Current path:", location.pathname, "Settings:", isSettingsPage);
const isTasksPage = location.pathname === "/tasks";
const isCalendarPage = location.pathname === "/calendar";
const isTeamPage = location.pathname === "/team";

  

  // Tasks are now loaded from the Express API and stored in MongoDB.
  const [tasks, setTasks] = useState([]);
  const [profileName, setProfileName] = useState(currentUser?.name || "");
const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const [settingsMessage, setSettingsMessage] = useState("");
const [settingsError, setSettingsError] = useState("");
const [settingsLoading, setSettingsLoading] = useState(false);
const [selectedTheme, setSelectedTheme] = useState(currentUser?.theme || "dark");
  const [tasksLoading, setTasksLoading] = useState(true);

  
useEffect(() => {
  let isMounted = true;

  const loadTasks = async () => {
    try {
      const response = await axios.get(API_URL);

      if (isMounted) {
        const apiTasks = response.data.tasks || [];
        setTasks(apiTasks.map(normalizeTask));
      }
    } catch (error) {
      console.error("Failed to load tasks from backend:", error);

      if (isMounted) {
        alert(
          "Could not connect to TaskForge backend. Make sure the server is running on port 5000."
        );
      }
    } finally {
      if (isMounted) {
        setTasksLoading(false);
      }
    }
  };

  loadTasks();

  return () => {
    isMounted = false;
  };
}, []);


  const [newForm, setNewForm] = useState(emptyForm);
  const [editingTask, setEditingTask] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activities, setActivities] = useState([]);
const [activitiesLoading, setActivitiesLoading] = useState(true);

const loadActivities = async () => {
  try {
    const response = await axios.get(ACTIVITIES_API_URL);
    setActivities(response.data.activities || []);
  } catch (error) {
    console.error("Failed to load activities:", error);
  } finally {
    setActivitiesLoading(false);
  }
};
const saveProfile = async (e) => {
  e.preventDefault();
  setSettingsMessage("");
  setSettingsError("");

  try {
    setSettingsLoading(true);

    const response = await axios.put(`${AUTH_API_URL}/profile`, {
      name: profileName
    });

    setSettingsMessage("Profile updated successfully!");
    window.location.reload();
  } catch (error) {
    setSettingsError(
      error.response?.data?.message || "Profile update failed."
    );
  } finally {
    setSettingsLoading(false);
  }
};
const saveTheme = async (theme) => {
  setSelectedTheme(theme);
  localStorage.setItem("taskforge_theme", theme);
  document.documentElement.setAttribute("data-theme", theme);

  setSettingsMessage("");
  setSettingsError("");

  try {
    setSettingsLoading(true);

    await axios.put(`${AUTH_API_URL}/theme`, { theme });

    setSettingsMessage("Theme preference saved!");
  } catch (error) {
    setSettingsError(
      error.response?.data?.message || "Theme update failed."
    );
  } finally {
    setSettingsLoading(false);
  }
};

const savePassword = async (e) => {
  e.preventDefault();
  setSettingsMessage("");
  setSettingsError("");

  try {
    setSettingsLoading(true);

    const response = await axios.put(
      `${AUTH_API_URL}/change-password`,
      { currentPassword, newPassword }
    );

    setSettingsMessage(response.data.message);
    setCurrentPassword("");
    setNewPassword("");
  } catch (error) {
    setSettingsError(
      error.response?.data?.message || "Password change failed."
    );
  } finally {
    setSettingsLoading(false);
  }
};




useEffect(() => {
  loadActivities();
}, []);

const [notifications, setNotifications] = useState([]);
const [unreadCount, setUnreadCount] = useState(0);
const [notificationOpen, setNotificationOpen] = useState(false);

const loadNotifications = async () => {
  try {
    const response = await axios.get(NOTIFICATIONS_API_URL);

    setNotifications(response.data.notifications || []);
    setUnreadCount(response.data.unreadCount || 0);
  } catch (error) {
    console.error("Failed to load notifications:", error);
  }
};

useEffect(() => {
  loadNotifications();

  const interval = setInterval(loadNotifications, 60000);

  return () => clearInterval(interval);
}, []);

const markNotificationRead = async (id) => {
  try {
    await axios.patch(`${NOTIFICATIONS_API_URL}/${id}/read`);

    setNotifications(prev =>
      prev.map(item =>
        item._id === id ? { ...item, isRead: true } : item
      )
    );

    setUnreadCount(prev => Math.max(0, prev - 1));
  } catch (error) {
    console.error("Failed to mark notification as read:", error);
  }
};

const markAllNotificationsRead = async () => {
  try {
    await axios.patch(`${NOTIFICATIONS_API_URL}/read-all`);

    setNotifications(prev =>
      prev.map(item => ({ ...item, isRead: true }))
    );

    setUnreadCount(0);
  } catch (error) {
    console.error("Failed to mark all as read:", error);
  }
};

const deleteNotification = async (id) => {
  try {
    await axios.delete(`${NOTIFICATIONS_API_URL}/${id}`);

    const deleted = notifications.find(item => item._id === id);

    setNotifications(prev =>
      prev.filter(item => item._id !== id)
    );

    if (deleted && !deleted.isRead) {
      setUnreadCount(prev => Math.max(0, prev - 1));
    }
  } catch (error) {
    console.error("Failed to delete notification:", error);
  }
};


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

const [members, setMembers] = useState([]);
const [membersLoading, setMembersLoading] = useState(true);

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

// Load members from MongoDB and migrate old Local Storage members once.

useEffect(() => {
  let isMounted = true;

  const loadMembers = async () => {
    try {
      const response = await axios.get(MEMBERS_API_URL);

      if (isMounted) {
        setMembers(
          (response.data.members || []).map(member => ({
            ...member,
            id: member._id || member.id
          }))
        );
      }
    } catch (error) {
      console.error("Failed to load members:", error);

      if (isMounted) {
        alert(
          error.response?.data?.message ||
          "Could not load team members."
        );
      }
    } finally {
      if (isMounted) {
        setMembersLoading(false);
      }
    }
  };

  loadMembers();

  return () => {
    isMounted = false;
  };
}, []);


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

// Create or update member in MongoDB.
const handleSaveMember = async (e) => {
  e.preventDefault();

  if (!memberForm.name.trim() || !memberForm.email.trim()) {
    alert("Please enter member name and email.");
    return;
  }

  try {
    if (editingMember) {
      const response = await axios.put(
        `${MEMBERS_API_URL}/${editingMember.id}`,
        memberForm
      );

      const updatedMember = {
        ...response.data.member,
        id: response.data.member._id
      };

      setMembers(prev =>
        prev.map(member =>
          member.id === editingMember.id ? updatedMember : member
        )
      );
    } else {
      const response = await axios.post(
        MEMBERS_API_URL,
        memberForm
      );

      const createdMember = {
        ...response.data.member,
        id: response.data.member._id
      };

      setMembers(prev => [...prev, createdMember]);
    }

    setMemberModalOpen(false);
    setEditingMember(null);
    setMemberForm(emptyMemberForm);
  } catch (error) {
    console.error("Failed to save member:", error);

    alert(
      error.response?.data?.message ||
      "Unable to save member. Please try again."
    );
  }
};

// Delete member from MongoDB.
const deleteMember = async (id) => {
  const confirmed = window.confirm(
    "Are you sure you want to delete this member?"
  );

  if (!confirmed) return;

  try {
    await axios.delete(`${MEMBERS_API_URL}/${id}`);

    setMembers(prev =>
      prev.filter(member => member.id !== id)
    );
  } catch (error) {
    console.error("Failed to delete member:", error);

    alert(
      error.response?.data?.message ||
      "Unable to delete member. Please try again."
    );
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

  // Create a task or update an existing task through the backend API.
  async function handleSave(event) {
    event.preventDefault();

    const title = newForm.title.trim();

    if (!title) {
      alert("Please enter a task title.");
      return;
    }

    const payload = {
      ...newForm,
      title,
      dueDate: newForm.dueDate || null,
      done: editingTask ? Boolean(editingTask.done) : false
    };

    try {
      if (editingTask) {
        const response = await axios.put(
          `${API_URL}/${editingTask.id}`,
          payload
        );

        const updatedTask = normalizeTask(response.data.task);
        setTasks(current =>
          current.map(task =>
            task.id === editingTask.id ? updatedTask : task
          )
        );
      } else {
        const response = await axios.post(API_URL, payload);
        const createdTask = normalizeTask(response.data.task);
        setTasks(current => [createdTask, ...current]);
      }

      setIsModalOpen(false);
      setEditingTask(null);
      setNewForm({ ...emptyForm });
    } catch (error) {
      console.error("Failed to save task:", error);
      alert(
        error.response?.data?.message ||
        "Unable to save task. Please check that the backend is running."
      );
    }
  }

  // Delete a task from MongoDB after confirmation.
  async function deleteTask(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(current => current.filter(task => task.id !== id));
    } catch (error) {
      console.error("Failed to delete task:", error);
      alert(
        error.response?.data?.message ||
        "Unable to delete task. Please try again."
      );
    }
  }

  // Mark a task completed or pending in MongoDB.
  async function toggleTask(id) {
    const selectedTask = tasks.find(task => task.id === id);
    if (!selectedTask) return;

    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        done: !selectedTask.done
      });

      const updatedTask = normalizeTask(response.data.task);
      setTasks(current =>
        current.map(task =>
          task.id === id ? updatedTask : task
        )
      );
    } catch (error) {
      console.error("Failed to update task status:", error);
      alert(
        error.response?.data?.message ||
        "Unable to update task status. Please try again."
      );
    }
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
    return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  }

  if (sortBy === "oldest") {
    return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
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

  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const priorityCounts = ["High", "Medium", "Low"].map(priority => ({
    name: priority,
    count: tasks.filter(task => (task.priority || "Medium") === priority).length
  }));

  const maxPriorityCount = Math.max(
    1,
    ...priorityCounts.map(item => item.count)
  );

  const upcomingTasks = tasks
    .filter(task => !task.done && task.dueDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const teamProductivity = members.map(member => {
    const assignedTasks = tasks.filter(
      task => String(task.assignedTo || "") === String(member.id)
    );

    const doneTasks = assignedTasks.filter(task => task.done).length;

    return {
      ...member,
      total: assignedTasks.length,
      done: doneTasks,
      progress: assignedTasks.length
        ? Math.round((doneTasks / assignedTasks.length) * 100)
        : 0
    };
  }).sort((a, b) => b.progress - a.progress);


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
    onClick={() => setMenuOpen(false)}
>
  <LayoutDashboard size={19} /> Dashboard
</NavLink>
          <NavLink
  to="/tasks"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
    onClick={() => setMenuOpen(false)}
>
  <CheckSquare size={19} /> My Tasks
</NavLink>
          <NavLink
  to="/calendar"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
    onClick={() => setMenuOpen(false)}
>
  <CalendarDays size={19} /> Calendar
</NavLink>
          <NavLink
  to="/team"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
    onClick={() => setMenuOpen(false)}
>
  <Users size={19} /> Team
</NavLink>

<NavLink
  to="/activity"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
  onClick={() => setMenuOpen(false)}
>
  <Activity size={19} /> Activity Log
</NavLink> 

        </nav>

        <div className="sidebar-bottom">
      
             <NavLink
  to="/settings"
  className={({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`
  }
  onClick={() => setMenuOpen(false)}
>
  <Settings size={19} />
  Settings
</NavLink>
          
          <div className="profile">
  <div className="avatar">
    {currentUser?.name?.charAt(0).toUpperCase() || "U"}
  </div>

  <div className="profile-details">
    <h4>{currentUser?.name || "User"}</h4>
    <p>{currentUser?.role || "Member"}</p>
  </div>

  <button
    className="logout-btn"
    onClick={onLogout}
    title="Logout"
  >
    Logout
  </button>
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
            
<div className="notification-wrapper">
  <button
    className="icon-button notification-button"
    aria-label="Notifications"
    onClick={() => setNotificationOpen(!notificationOpen)}
  >
    <Bell />

    {unreadCount > 0 && (
      <span className="notification-badge">
        {unreadCount > 99 ? "99+" : unreadCount}
      </span>
    )}
  </button>

  {notificationOpen && (
    <div className="notification-panel">
      <div className="notification-header">
        <div>
          <h3>Notifications</h3>
          <p>{unreadCount} unread notifications</p>
        </div>

        {unreadCount > 0 && (
          <button onClick={markAllNotificationsRead}>
            Mark all read
          </button>
        )}
      </div>

      <div className="notification-list">
        {notifications.length === 0 ? (
          <div className="notification-empty">
            <Bell size={25} />
            <p>No notifications yet</p>
          </div>
        ) : (
          notifications.map(notification => (
            <div
              className={`notification-item ${
                notification.isRead ? "read" : "unread"
              }`}
              key={notification._id}
            >
              <div
                className="notification-content"
                onClick={() =>
                  !notification.isRead &&
                  markNotificationRead(notification._id)
                }
              >
                <strong>{notification.title}</strong>
                <p>{notification.message}</p>
                <small>
                  {new Date(notification.createdAt).toLocaleString("en-IN")}
                </small>
              </div>

              <button
                className="notification-delete"
                onClick={() => deleteNotification(notification._id)}
                aria-label="Delete notification"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )}
</div>

            <div className="avatar">
  {currentUser?.name?.charAt(0).toUpperCase() || "U"}
</div>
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

    {membersLoading && (
  <p>Loading team members from MongoDB...</p>
)}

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

{isActivityPage && (
  <div className="activity-page">
    <div className="activity-header">
      <div>
        <p className="date">WORKSPACE / ACTIVITY</p>
        <h1>Activity Log</h1>
        <p className="subtitle">
          Track everything happening in your workspace.
        </p>
      </div>

      <button className="secondary-btn" onClick={loadActivities}>
        Refresh
      </button>
    </div>

    <div className="activity-card">
      <div className="activity-card-heading">
        <h2>Recent Activities</h2>
        <span>{activities.length} activities</span>
      </div>

      {activitiesLoading ? (
        <p className="activity-empty">Loading activities...</p>
      ) : activities.length === 0 ? (
        <div className="activity-empty">
          <Activity size={32} />
          <h3>No activities yet</h3>
          <p>Create, update or complete a task to see its history here.</p>
        </div>
      ) : (
        <div className="activity-list">
          {activities.map(item => (
            <div className="activity-item" key={item._id}>
              <div className={`activity-icon activity-${item.action}`}>
                <Activity size={18} />
              </div>

              <div className="activity-details">
                <strong>{item.message}</strong>

                {item.task?.title && (
                  <p>Task: {item.task.title}</p>
                )}

                {item.memberName && (
                  <p>Team member: {item.memberName}</p>
                )}

                <small>
                  {new Date(item.createdAt).toLocaleString("en-IN")}
                </small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </div>
)}

{isSettingsPage && (
  <div className="settings-page">
    <div className="settings-heading">
      <p className="date">WORKSPACE / SETTINGS</p>
      <h1>Settings</h1>
      <p className="subtitle">Manage your account and preferences.</p>
    </div>

    {settingsMessage && (
      <div className="settings-success">{settingsMessage}</div>
    )}

    {settingsError && (
      <div className="settings-error">{settingsError}</div>
    )}

    <div className="settings-card">
      <h2>Profile Information</h2>
      <p>Update your personal account details.</p>

      <form onSubmit={saveProfile}>
        <label>Full Name</label>
        <input
          value={profileName}
          onChange={(e) => setProfileName(e.target.value)}
          required
        />

        <label>Email Address</label>
        <input value={currentUser?.email || ""} disabled />

        <button type="submit" disabled={settingsLoading}>
          Save Profile
        </button>
      </form>
    </div>

    <div className="settings-card">
      <h2>Password & Security</h2>
      <p>Change your account password securely.</p>

      <form onSubmit={savePassword}>
        <label>Current Password</label>
        <input
          type="password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          required
        />

        <label>New Password</label>
        <input
          type="password"
          minLength={8}
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={settingsLoading}>
          Change Password
        </button>
      </form>
    </div>

    <div className="settings-card">
      <h2>Appearance</h2>
      <p>Choose your preferred workspace theme.</p>

      <div className="theme-options">
        <button
          type="button"
          className={selectedTheme === "dark" ? "selected" : ""}
          onClick={() => saveTheme("dark")}
        >
          Dark Mode
        </button>

        <button
          type="button"
          className={selectedTheme === "light" ? "selected" : ""}
          onClick={() => saveTheme("light")}
        >
          Light Mode
        </button>
      </div>
    </div>
  </div>
)}

          {!isTasksPage && !isCalendarPage && !isTeamPage && !isActivityPage && !isSettingsPage && (
  <div className="welcome">
            <div>
              <p className="date">TASK MANAGEMENT WORKSPACE</p>
              <h1>Welcome back, {currentUser?.name || "User"} 👋</h1>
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
          {!isTasksPage && !isCalendarPage && !isTeamPage && !isActivityPage && !isSettingsPage && (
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


{!isTasksPage && !isCalendarPage && !isTeamPage && !isActivityPage && !isSettingsPage && (
  <div className="analytics-section">
    <div className="analytics-heading">
      <div>
        <h2>Dashboard Analytics</h2>
        <p>Your workspace performance at a glance.</p>
      </div>
      <span>Live Overview</span>
    </div>

    <div className="analytics-grid">
      <div className="analytics-card">
        <h3>Task Completion</h3>
        <p className="analytics-muted">Overall progress</p>

        <div className="completion-content">
          <div
            className="completion-ring"
            style={{
              background: `conic-gradient(#7655e9 ${completionRate}%, var(--border) ${completionRate}% 100%)`
            }}
          >
            <div className="completion-ring-inner">
              <strong>{completionRate}%</strong>
              <small>Completed</small>
            </div>
          </div>

          <div className="completion-details">
            <p><strong>{completed}</strong> Completed</p>
            <p><strong>{pending}</strong> Pending</p>
            <p><strong>{tasks.length}</strong> Total Tasks</p>
          </div>
        </div>
      </div>

      <div className="analytics-card">
        <h3>Priority Distribution</h3>
        <p className="analytics-muted">Tasks by priority</p>

        <div className="priority-chart">
          {priorityCounts.map(item => (
            <div className="priority-chart-row" key={item.name}>
              <div className="priority-chart-label">
                <span>{item.name}</span>
                <strong>{item.count}</strong>
              </div>
              <div className="analytics-track">
                <div
                  className={`analytics-fill priority-${item.name.toLowerCase()}`}
                  style={{
                    width: `${(item.count / maxPriorityCount) * 100}%`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="analytics-card">
        <h3>Completed vs Pending</h3>
        <p className="analytics-muted">Task status breakdown</p>

        <div className="status-chart">
          <div
            className="status-completed"
            style={{ width: `${completionRate}%` }}
          />
          <div
            className="status-pending"
            style={{ width: `${100 - completionRate}%` }}
          />
        </div>

        <div className="status-legend">
          <span><i className="legend-completed" /> Completed ({completed})</span>
          <span><i className="legend-pending" /> Pending ({pending})</span>
        </div>
      </div>

      <div className="analytics-card">
        <h3>Upcoming Deadlines</h3>
        <p className="analytics-muted">Your next pending tasks</p>

        <div className="deadline-list">
          {upcomingTasks.length === 0 ? (
            <p className="analytics-empty">No pending deadlines.</p>
          ) : (
            upcomingTasks.map(task => (
              <div className="deadline-item" key={task.id}>
                <div>
                  <strong>{task.title}</strong>
                  <small>{task.category || "General"}</small>
                </div>
                <span className={`due-badge ${getDueDateStatus(task.dueDate, task.done)}`}>
                  {new Date(`${task.dueDate}T00:00:00`).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short"
                  })}
                </span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="analytics-card productivity-card">
        <h3>Team Productivity</h3>
        <p className="analytics-muted">Member-wise task completion</p>

        {teamProductivity.length === 0 ? (
          <p className="analytics-empty">No team members added yet.</p>
        ) : (
          teamProductivity.map(member => (
            <div className="productivity-item" key={member.id}>
              <div className="productivity-info">
                <strong>{member.name}</strong>
                <span>{member.done}/{member.total} completed · {member.progress}%</span>
              </div>
              <div className="analytics-track">
                <div
                  className="analytics-fill productivity-fill"
                  style={{ width: `${member.progress}%` }}
                />
              </div>
            </div>
          ))
        )}
      </div>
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
          {!isCalendarPage && !isTeamPage && !isActivityPage && !isSettingsPage && (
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
              {tasksLoading ? (
                <div className="empty">
                  <p>Loading tasks from MongoDB...</p>
                </div>
              ) : sortedTasks.map(task => (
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

              {!tasksLoading && filteredTasks.length === 0 && (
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


function AppContent() {
  const [token, setToken] = useState(
    () => localStorage.getItem("taskforge_token")
  );

  const [currentUser, setCurrentUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(
    () => Boolean(localStorage.getItem("taskforge_token"))
  );

  useEffect(() => {
    const verifyUser = async () => {
      if (!token) {
        setCurrentUser(null);
        setCheckingAuth(false);
        return;
      }

      

      try {
        axios.defaults.headers.common.Authorization =
  `Bearer ${token}`;
        const response = await axios.get(
          `${AUTH_API_URL}/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setCurrentUser(response.data.user);
      } catch (error) {
  localStorage.removeItem("taskforge_token");
  delete axios.defaults.headers.common.Authorization;
  setToken(null);
  setCurrentUser(null);
}
      
      finally {
        setCheckingAuth(false);
      }
    };

    verifyUser();
  }, [token]);

  const handleAuthenticated = (data) => {
  localStorage.setItem("taskforge_token", data.token);

  axios.defaults.headers.common.Authorization =
    `Bearer ${data.token}`;

  setToken(data.token);
  setCurrentUser(data.user);
};


  const handleLogout = () => {
  localStorage.removeItem("taskforge_token");
  delete axios.defaults.headers.common.Authorization;

  setToken(null);
  setCurrentUser(null);
};

  if (checkingAuth) {
    return (
      <div className="auth-loading">
        <div className="auth-loader" />
        <p>Loading your workspace...</p>
      </div>
    );
  }

  if (!token || !currentUser) {
    return <AuthScreen onAuthenticated={handleAuthenticated} />;
  }

  return (
    <TaskForgeLayout
      currentUser={currentUser}
      onLogout={handleLogout}
    />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
