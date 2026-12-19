import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeWidget, resetDashboard } from './store/dashboardSlice'
import WidgetCard from './components/WidgetCard'
import AddWidgetDrawer from './components/AddWidgetDrawer'
import Icon from './components/Icon'

export default function App() {
  const categories = useSelector((s) => s.dashboard.categories)
  const dispatch = useDispatch()
  const [query, setQuery] = useState('')
  const [drawerTab, setDrawerTab] = useState(null) // { tab, mode: 'manage' | 'create' }, or null when closed

  const term = query.trim().toLowerCase()
  const sections = categories
    .map((c) => ({
      ...c,
      shown: c.widgets.filter((w) => w.visible && w.name.toLowerCase().includes(term)),
    }))
    .filter((c) => (term ? c.shown.length > 0 : c.widgets.length > 0))

  return (
    <>
      <header className="topbar">
        <nav className="crumbs">
          Home <span>›</span> <strong>Dashboard V2</strong>
        </nav>
        <input
          type="search"
          className="search"
          placeholder="Search anything..."
          aria-label="Search widgets"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="user" aria-hidden="true">
          <span className="blank" />
          <Icon name="chevron" />
          <Icon name="bell" />
          <Icon name="user" />
          <span className="blank" />
        </div>
      </header>

      <span className="side-toggle" aria-hidden="true" />

      <main>
        <div className="title-row">
          <h1>CNAPP Dashboard</h1>
          <div className="actions">
            <button className="btn" onClick={() => setDrawerTab({ tab: categories[0].id, mode: 'manage' })}>
              Add Widget <Icon name="plus" />
            </button>
            <button
              className="btn"
              title="Reset to default widgets"
              aria-label="Reset to default widgets"
              onClick={() => window.confirm('Reset the dashboard? Added widgets will be deleted.') && dispatch(resetDashboard())}
            >
              <Icon name="refresh" />
            </button>
            <button className="btn" aria-label="More options">
              <Icon name="more" />
            </button>
            <label className="range">
              <span className="clock">
                <Icon name="clock" />
              </span>
              <select aria-label="Time range" defaultValue="2">
              <option value="2">Last 2 days</option>
              <option value="7">Last 7 days</option>
              <option value="30">Last 30 days</option>
              </select>
              <Icon name="chevron" />
            </label>
          </div>
        </div>

        {sections.length === 0 && <p className="no-results">No widgets match “{query}”.</p>}

        {sections.map((category) => (
          <section key={category.id}>
            <h2>{category.name}</h2>
            <div className="grid">
              {category.shown.map((widget) => (
                <WidgetCard
                  key={widget.id}
                  widget={widget}
                  onRemove={() => dispatch(removeWidget({ categoryId: category.id, widgetId: widget.id }))}
                />
              ))}
              {!term && (
                <div className="card add-card">
                  <button className="btn" onClick={() => setDrawerTab({ tab: category.id, mode: 'create' })}>
                    <Icon name="plus" /> Add Widget
                  </button>
                </div>
              )}
            </div>
          </section>
        ))}
      </main>

      {drawerTab && <AddWidgetDrawer initialTab={drawerTab.tab} mode={drawerTab.mode} onClose={() => setDrawerTab(null)} />}
    </>
  )
}
