import { describe, it, expect } from 'vitest'
import reducer, { initialState, addWidget, removeWidget, setVisibility, resetDashboard } from './dashboardSlice'

const widgetsOf = (state, id) => state.categories.find((c) => c.id === id).widgets

describe('dashboard slice', () => {
  it('adds a widget to the chosen category only', () => {
    const state = reducer(initialState, addWidget({ categoryId: 'cwpp', name: ' New ', text: 'Hello' }))
    expect(widgetsOf(state, 'cwpp').at(-1)).toMatchObject({ name: 'New', text: 'Hello', visible: true })
    expect(widgetsOf(state, 'cspm')).toHaveLength(2)
  })

  it('removes a widget and allows it to be restored', () => {
    const removed = reducer(initialState, removeWidget({ categoryId: 'cspm', widgetId: 'cloud-accounts' }))
    expect(widgetsOf(removed, 'cspm')[0].visible).toBe(false)
    const restored = reducer(removed, setVisibility({ 'cloud-accounts': true }))
    expect(widgetsOf(restored, 'cspm')[0].visible).toBe(true)
  })

  it('resets to the default JSON', () => {
    const changed = reducer(initialState, addWidget({ categoryId: 'ticket', name: 'A', text: 'B' }))
    expect(reducer(changed, resetDashboard())).toEqual(initialState)
  })
})
