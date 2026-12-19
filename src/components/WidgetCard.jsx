import { DonutChart, BarChart, EmptyChart } from './Charts'

export default function WidgetCard({ widget, onRemove }) {
  return (
    <article className="card">
      <div className="card-head">
        <h3>{widget.name}</h3>
        <button className="remove" aria-label={`Remove ${widget.name}`} title="Remove widget" onClick={onRemove}>
          ✕
        </button>
      </div>
      {widget.type === 'donut' && <DonutChart data={widget.data} total={widget.total} />}
      {widget.type === 'bar' && <BarChart {...widget} />}
      {widget.type === 'empty' && <EmptyChart />}
      {widget.type === 'text' && <p className="widget-text">{widget.text}</p>}
    </article>
  )
}
