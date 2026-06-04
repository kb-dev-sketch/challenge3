import { useState, useEffect, useCallback } from "react";
import { useAuth } from "../context/AuthContext";
import { authApi, taskApi, uploadApi } from "../api";

const TABS = ["agents", "tasks", "upload"];

export default function Home() {
  const { user, token, logout } = useAuth();
  const [tab, setTab] = useState("agents");

  const [agents, setAgents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const [agentForm, setAgentForm] = useState({
    firstName: "",
    email: "",
    password: "",
    phoneNumber: "",
  });

  const [uploadFile, setUploadFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  const loadAgents = useCallback(async () => {
    const data = await authApi.getAgents();
    setAgents(data.agents || []);
  }, []);

  const loadTasks = useCallback(async () => {
    const data = await taskApi.list();
    setTasks(data.tasks || []);
  }, []);

  const unassignedCount = tasks.filter((t) => !t.assignedAgent).length;

  const onAssignAgents = async () => {
    setMsg("");
    setErr("");
    try {
      const data = await taskApi.assignAgents();
      setMsg(data.message + (data.updated ? ` (${data.updated} tasks)` : ""));
      await loadTasks();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const refresh = useCallback(async () => {
    setLoading(true);
    setErr("");
    try {
      await Promise.all([loadAgents(), loadTasks()]);
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setLoading(false);
    }
  }, [loadAgents, loadTasks]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const onCreateAgent = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const data = await authApi.createAgent(agentForm);
      setMsg(data.message || "Agent added");
      setAgentForm({
        firstName: "",
        email: "",
        password: "",
        phoneNumber: "",
      });
      await loadAgents();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const onDeleteAgent = async (id) => {
    if (!window.confirm("Delete this agent?")) return;
    setMsg("");
    setErr("");
    try {
      const data = await authApi.deleteAgent(id);
      setMsg(data.message || "Deleted");
      await loadAgents();
    } catch (ex) {
      setErr(ex.message);
    }
  };

  const onUpload = async (e) => {
    e.preventDefault();
    if (!uploadFile) {
      setErr("Pick a file first");
      return;
    }
    setUploading(true);
    setMsg("");
    setErr("");
    const fd = new FormData();
    fd.append("file", uploadFile);
    try {
      const data = await uploadApi.file(fd, token);
      setMsg(
        data.message +
          (data.totalTasks != null ? ` (${data.totalTasks} rows)` : "")
      );
      setUploadFile(null);
      await loadTasks();
    } catch (ex) {
      setErr(ex.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="layout">
      <header className="topbar">
        <div>
          <strong>Agent desk</strong>
          <span className="muted small"> · {user?.email}</span>
        </div>
        <button type="button" className="btn-ghost" onClick={logout}>
          Logout
        </button>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            className={tab === t ? "tab active" : "tab"}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
        <button
          type="button"
          className="tab refresh"
          onClick={refresh}
          disabled={loading}
          title="reload data"
        >
          ↻
        </button>
      </nav>

      {(msg || err) && (
        <div className="banner-area">
          {msg && <p className="banner ok">{msg}</p>}
          {err && <p className="banner bad">{err}</p>}
        </div>
      )}

      <main className="content">
        {tab === "agents" && (
          <section className="panel">
            <h2>New agent</h2>
            <form className="grid-form" onSubmit={onCreateAgent}>
              <label>
                Name
                <input
                  value={agentForm.firstName}
                  onChange={(e) =>
                    setAgentForm({ ...agentForm, firstName: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={agentForm.email}
                  onChange={(e) =>
                    setAgentForm({ ...agentForm, email: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Phone
                <input
                  value={agentForm.phoneNumber}
                  onChange={(e) =>
                    setAgentForm({
                      ...agentForm,
                      phoneNumber: e.target.value,
                    })
                  }
                  required
                />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={agentForm.password}
                  onChange={(e) =>
                    setAgentForm({ ...agentForm, password: e.target.value })
                  }
                  required
                />
              </label>
              <button type="submit" className="btn-primary">
                Save
              </button>
            </form>

            <h2>All agents ({agents.length})</h2>
            {agents.length === 0 ? (
              <p className="muted">None yet — add one above.</p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {agents.map((a) => (
                    <tr key={a._id}>
                      <td>{a.firstName}</td>
                      <td>{a.email}</td>
                      <td>{a.phoneNumber}</td>
                      <td>
                        <button
                          type="button"
                          className="btn-danger"
                          onClick={() => onDeleteAgent(a._id)}
                        >
                          remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {tab === "tasks" && (
          <section className="panel">
            <div className="panel-head">
              <h2>Tasks</h2>
              {unassignedCount > 0 && agents.length > 0 && (
                <button
                  type="button"
                  className="btn-primary"
                  onClick={onAssignAgents}
                >
                  Assign {unassignedCount} to agents
                </button>
              )}
            </div>
            {unassignedCount > 0 && agents.length === 0 && (
              <p className="muted small">
                Tasks have no agent — add an agent on the agents tab, then use
                assign or re-upload your file.
              </p>
            )}
            {tasks.length === 0 ? (
              <p className="muted">
                No tasks. Upload a spreadsheet on the upload tab (needs at least
                one agent).
              </p>
            ) : (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Notes</th>
                    <th>Agent</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map((t) => (
                    <tr key={t._id}>
                      <td>{t.firstName}</td>
                      <td>{t.phone}</td>
                      <td>{t.notes}</td>
                      <td>
                        {t.assignedAgent?.firstName ||
                          t.assignedAgent?.email ||
                          "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}

        {tab === "upload" && (
          <section className="panel">
            <h2>Upload tasks file</h2>
            <p className="muted small">
              CSV or xlsx. Columns: firstName, phone, notes. Tasks get split
              round-robin across agents.
            </p>
            <form className="upload-form" onSubmit={onUpload}>
              <input
                type="file"
                accept=".csv,.xlsx,.xls"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
              />
              <button
                type="submit"
                className="btn-primary"
                disabled={uploading || !uploadFile}
              >
                {uploading ? "Uploading..." : "Upload"}
              </button>
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
