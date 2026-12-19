const sum = (data) => data.reduce((total, d) => total + d.value, 0)

function Legend({ data }) {
  return (
    <ul className="legend">
      {data.map((d) => (
        <li key={d.label}>
          <i style={{ background: d.color }} />
          {d.label} ({d.value})
        </li>
      ))}
    </ul>
  )
}

export function DonutChart({ data, total }) {
  const whole = sum(data)
  let start = 0
  const stops = data.map((d) => {
    const end = start + (d.value / whole) * 100
    const stop = `${d.color} ${start}% ${end}%`
    start = end
    return stop
  })

  return (
    <div className="donut-wrap">
      <div className="donut" style={{ background: `conic-gradient(${stops.join(', ')})` }}>
        <div>
          <strong>{total ?? whole}</strong>
          <span>Total</span>
        </div>
      </div>
      <Legend data={data} />
    </div>
  )
}

export function BarChart({ data, total, unit }) {
  return (
    <div>
      <p className="bar-total">
        <strong>{total}</strong> {unit}
      </p>
      <div className="bar">
        {data.map((d) => (
          <span key={d.label} title={`${d.label}: ${d.value}`} style={{ flexGrow: d.value, background: d.color }} />
        ))}
      </div>
      <div className="bar-legend">
        <Legend data={data} />
      </div>
    </div>
  )
}

export function EmptyChart() {
  return (
    <div className="empty">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
        <path d="M3 21h18M5 21v-6h3v6M11 21v-9h3v9M17 21V9h3v12M4 10l6-5 4 2 6-5" />
      </svg>
      No Graph data available!
    </div>
  )
}
