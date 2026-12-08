import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { api } from './api'

function AuthPage({ mode, onAuth }) {
  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const register = mode === 'register'
  async function submit(e) {
    e.preventDefault(); setError('')
    if (!form.username.trim() || !form.password) return setError('Username and password are required.')
    if (register && form.password.length < 8) return setError('Use a password with at least 8 characters.')
    setBusy(true)
    try {
      const result = await api(`/auth/${register ? 'register' : 'login'}/`, {
        method: 'POST', headers: {}, body: JSON.stringify(form)
      })
      localStorage.setItem('tasknest_token', result.token)
      localStorage.setItem('tasknest_user', JSON.stringify(result.user))
      onAuth(result.user); navigate('/')
    } catch (err) { setError(err.message) } finally { setBusy(false) }
  }
  return <main className="auth-layout">
    <section className="auth-aside">
      <Link className="brand brand-light" to="/"><span className="brand-mark">✳</span> tasknest</Link>
      <div className="aside-copy"><p className="eyebrow">A LITTLE MORE CLARITY</p><h1>Make room for what matters.</h1><p>One calm space for the things you want to get done.</p><div className="orb orb-one"/><div className="orb orb-two"/></div>
      <p className="aside-foot">Small steps count. Every single one.</p>
    </section>
    <section className="auth-main"><div className="auth-card">
      <p className="eyebrow">{register ? 'YOUR NEXT CHAPTER' : 'WELCOME BACK'}</p>
      <h2>{register ? 'Create your space' : 'Good to see you'}</h2>
      <p className="muted">{register ? 'Start with one small thing.' : 'Pick up right where you left off.'}</p>
      {error && <div className="alert" role="alert">{error}</div>}
      <form onSubmit={submit} className="stack">
        <label>Username<input autoComplete="username" value={form.username} onChange={e=>setForm({...form,username:e.target.value})} placeholder="e.g. farhan" required /></label>
        {register && <label>Email <span className="optional">(optional)</span><input type="email" autoComplete="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com" /></label>}
        <label>Password<input type="password" autoComplete={register ? 'new-password':'current-password'} value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder={register ? 'At least 8 characters':'Your password'} required minLength={register ? 8:1}/></label>
        <button className="primary wide" disabled={busy}>{busy ? 'One moment…' : register ? 'Create account' : 'Log in'} <span>→</span></button>
      </form>
      <p className="switch-auth">{register ? 'Already have an account?' : 'New to TaskNest?'} <Link to={register ? '/login':'/register'}>{register ? 'Log in':'Create an account'}</Link></p>
    </div></section>
  </main>
}

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ title:'', description:'', priority:'medium', due_date:'', completed:false })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  async function load() {
    setLoading(true)
    try { setTasks(await api('/tasks/')); setError('') }
    catch(e) { setError(e.message) } finally { setLoading(false) }
  }
  useEffect(() => { load() }, [])
  const counts = useMemo(() => ({ all:tasks.length, open:tasks.filter(t=>!t.completed).length, done:tasks.filter(t=>t.completed).length }), [tasks])
  const visible = tasks.filter(t => filter==='all' || (filter==='open'&&!t.completed) || (filter==='done'&&t.completed))
    .filter(t => `${t.title} ${t.description}`.toLowerCase().includes(search.toLowerCase()))
  function startEdit(task) {
    setEditing(task.id); setForm({title:task.title,description:task.description,priority:task.priority,due_date:task.due_date||'',completed:task.completed})
    setError(''); document.getElementById('task-title')?.focus()
  }
  function resetForm() { setEditing(null); setForm({title:'',description:'',priority:'medium',due_date:'',completed:false}) }
  async function save(e) {
    e.preventDefault(); setError('')
    if (!form.title.trim()) return setError('Give your task a title first.')
    setSaving(true)
    const payload = {...form, due_date:form.due_date || null}
    try {
      await api(editing ? `/tasks/${editing}/` : '/tasks/', { method:editing?'PATCH':'POST', body:JSON.stringify(payload) })
      resetForm(); await load()
    } catch(e) { setError(e.message) } finally { setSaving(false) }
  }
  async function toggle(task) {
    try { await api(`/tasks/${task.id}/`, {method:'PATCH',body:JSON.stringify({completed:!task.completed})}); await load() }
    catch(e) { setError(e.message) }
  }
  async function remove(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return
    try { await api(`/tasks/${task.id}/`, {method:'DELETE'}); await load() } catch(e) { setError(e.message) }
  }
  return <div className="app-shell">
    <aside className="sidebar">
      <Link className="brand" to="/"><span className="brand-mark">✳</span> tasknest</Link>
      <div className="side-label">WORKSPACE</div>
      <button className={`nav-item ${filter==='all'?'active':''}`} onClick={()=>setFilter('all')}><span>▦</span> All tasks <b>{counts.all}</b></button>
      <button className={`nav-item ${filter==='open'?'active':''}`} onClick={()=>setFilter('open')}><span>◷</span> In progress <b>{counts.open}</b></button>
      <button className={`nav-item ${filter==='done'?'active':''}`} onClick={()=>setFilter('done')}><span>✓</span> Completed <b>{counts.done}</b></button>
      <div className="sidebar-bottom"><div className="avatar">{(user?.username||'U').slice(0,1).toUpperCase()}</div><div className="user-meta"><strong>{user?.username||'User'}</strong><small>Your personal space</small></div><button className="icon-button" title="Log out" onClick={onLogout}>↗</button></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark">✳</span> tasknest</div><span className="topbar-note">A calmer kind of productivity</span><div className="date-pill">{new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})}</div></header>
      <section className="welcome"><div><p className="eyebrow">YOUR PERSONAL DASHBOARD</p><h1>Let's make today <em>count.</em></h1><p className="muted">A little progress is still progress, {user?.username}.</p></div><div className="welcome-art" aria-hidden="true"><span>✳</span><i>✦</i><b>·</b></div></section>
      <section className="stats-grid">
        <div className="stat-card"><div className="stat-icon lavender">▦</div><span>Total tasks</span><strong>{counts.all}</strong><small>Everything on your plate</small></div>
        <div className="stat-card"><div className="stat-icon peach">◷</div><span>In progress</span><strong>{counts.open}</strong><small>One step at a time</small></div>
        <div className="stat-card"><div className="stat-icon mint">✓</div><span>Completed</span><strong>{counts.done}</strong><small>Look at you go</small></div>
      </section>
      <section className="workspace-grid">
        <div className="tasks-panel">
          <div className="section-heading"><div><h2>Your tasks</h2><p className="muted">Keep the important things close.</p></div><span className="count-chip">{visible.length} shown</span></div>
          <div className="task-tools"><label className="searchbox"><span>⌕</span><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search your tasks…" aria-label="Search tasks"/></label>
          <select aria-label="Filter tasks" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All tasks</option><option value="open">In progress</option><option value="done">Completed</option></select></div>
          {error && <div className="alert" role="alert">{error}<button onClick={()=>setError('')} aria-label="Dismiss error">×</button></div>}
          {loading ? <div className="empty-state"><div className="loader"/>Loading your tasks…</div> : visible.length===0 ? <div className="empty-state"><div className="empty-icon">✧</div><h3>{search?'No matches found':'A little space to begin'}</h3><p>{search?'Try another search.':'Add your first task using the form.'}</p></div> :
            <div className="task-list">{visible.map(task=><article className={`task-row ${task.completed?'is-done':''}`} key={task.id}>
              <button className={`task-check ${task.completed?'checked':''}`} onClick={()=>toggle(task)} aria-label={task.completed?'Mark incomplete':'Mark complete'}>{task.completed?'✓':''}</button>
              <div className="task-copy"><h3>{task.title}</h3>{task.description&&<p>{task.description}</p>}<div className="task-tags"><span className={`priority ${task.priority}`}>{task.priority} priority</span>{task.due_date&&<span className="due-date">◷ {task.due_date}</span>}</div></div>
              <div className="task-actions"><button onClick={()=>startEdit(task)} title="Edit task" aria-label="Edit task">✎</button><button onClick={()=>remove(task)} title="Delete task" aria-label="Delete task">×</button></div>
            </article>)}</div>}
        </div>
        <aside className="form-panel"><div className="form-heading"><span className="form-spark">✳</span><div><h2>{editing?'Edit task':'Quick capture'}</h2><p>{editing?'Make a few changes.':'Get it out of your head.'}</p></div></div>
          <form onSubmit={save} className="stack task-form">
            <label>Task title <span className="required">*</span><input id="task-title" maxLength={120} value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="What needs doing?" required /></label>
            <label>Notes <span className="optional">(optional)</span><textarea rows="3" maxLength={1000} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Add a little context…"/></label>
            <div className="form-row"><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label><label>Due date<input type="date" value={form.due_date} onChange={e=>setForm({...form,due_date:e.target.value})}/></label></div>
            {editing && <label className="inline-check"><input type="checkbox" checked={form.completed} onChange={e=>setForm({...form,completed:e.target.checked})}/> Mark as completed</label>}
            <button className="primary wide" disabled={saving}>{saving?'Saving…':editing?'Save changes':'Add task'} <span>↗</span></button>
            {editing&&<button type="button" className="secondary wide" onClick={resetForm}>Cancel edit</button>}
          </form>
          <div className="gentle-tip"><span>✦</span><p><strong>A gentle reminder</strong><br/>You don't have to do everything at once. Start with one thing.</p></div>
        </aside>
      </section>
      <footer className="footer">Made for your focus, not your stress. <span>✳ tasknest</span></footer>
    </main>
  </div>
}

export default function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('tasknest_user')) } catch { return null }
  })
  function logout() { localStorage.removeItem('tasknest_token'); localStorage.removeItem('tasknest_user'); setUser(null) }
  return <Routes>
    <Route path="/login" element={user ? <Navigate to="/" replace/> : <AuthPage mode="login" onAuth={setUser}/>} />
    <Route path="/register" element={user ? <Navigate to="/" replace/> : <AuthPage mode="register" onAuth={setUser}/>} />
    <Route path="/" element={user ? <Dashboard user={user} onLogout={logout}/> : <Navigate to="/login" replace/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>
}
