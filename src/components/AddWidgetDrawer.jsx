import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addWidget, setVisibility } from '../store/dashboardSlice'

export default function AddWidgetDrawer({ initialTab, mode, onClose }) {
  const categories = useSelector((s) => s.dashboard.categories)
  const dispatch = useDispatch()
  const [tab, setTab] = useState(initialTab)
  const [changes, setChanges] = useState({}) // widgetId -> checked, applied on Confirm
  const [query, setQuery] = useState('')
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const category = categories.find((c) => c.id === tab)
  const term = query.trim().toLowerCase()
  // With a search term, look through every category; otherwise show the open tab.
  const list = (term ? categories : [category]).flatMap((c) =>
    c.widgets.filter((w) => w.name.toLowerCase().includes(term)).map((w) => ({ ...w, tab: c.tab })),
  )

  const create = (e) => {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return
    dispatch(addWidget({ categoryId: tab, name, text }))
    onClose()
  }

  const confirm = () => {
    dispatch(setVisibility(changes))
    onClose()
  }

  return (
    <div className="overlay" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true" aria-label="Add Widget" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          Add Widget
          <button aria-label="Close" onClick={onClose}>✕</button>
        </div>

        <div className="drawer-body">
          <p>Personalise your dashboard by adding the following widget</p>
          <div className="tabs" role="tablist">
            {categories.map((c) => (
              <button key={c.id} role="tab" aria-selected={c.id === tab} onClick={() => setTab(c.id)}>
                {c.tab}
              </button>
            ))}
          </div>

          {mode === 'manage' && (
            <input type="search" placeholder="Search all widgets..." aria-label="Search all widgets" value={query} onChange={(e) => setQuery(e.target.value)} />
          )}

          {mode === 'manage' ? (
            <ul className="widget-list">
              {list.map((w) => (
                <li key={w.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={changes[w.id] ?? w.visible}
                      onChange={(e) => setChanges({ ...changes, [w.id]: e.target.checked })}
                    />
                    {w.name}
                    {term && <small>{w.tab}</small>}
                  </label>
                </li>
              ))}
              {list.length === 0 && <li className="none">No widgets found.</li>}
            </ul>
          ) : (
            <form id="new-widget" onSubmit={create}>
              <h4>New widget in {category.name}</h4>
              <input placeholder="Widget name" aria-label="Widget name" value={name} onChange={(e) => setName(e.target.value)} required autoFocus />
              <textarea placeholder="Widget text" aria-label="Widget text" rows="3" value={text} onChange={(e) => setText(e.target.value)} required />
            </form>
          )}
        </div>

        <div className="drawer-foot">
          <button className="btn" onClick={onClose}>Cancel</button>
          {mode === 'manage' ? (
            <button className="btn primary" onClick={confirm}>Confirm</button>
          ) : (
            <button className="btn primary" type="submit" form="new-widget" disabled={!name.trim() || !text.trim()}>
              Confirm
            </button>
          )}
        </div>
      </aside>
    </div>
  )
}
