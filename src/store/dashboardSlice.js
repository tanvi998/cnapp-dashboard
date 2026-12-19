import { createSlice, nanoid } from '@reduxjs/toolkit'
import defaults from '../data/dashboard.json'

export const initialState = defaults

const findCategory = (state, id) => state.categories.find((c) => c.id === id)

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    addWidget: {
      reducer(state, { payload: { categoryId, widget } }) {
        findCategory(state, categoryId)?.widgets.push(widget)
      },
      prepare({ categoryId, name, text }) {
        return {
          payload: {
            categoryId,
            widget: { id: nanoid(), name: name.trim(), text: text.trim(), type: 'text', visible: true },
          },
        }
      },
    },
    // Removing only hides the widget, so it can be ticked again from the drawer.
    removeWidget(state, { payload: { categoryId, widgetId } }) {
      const widget = findCategory(state, categoryId)?.widgets.find((w) => w.id === widgetId)
      if (widget) widget.visible = false
    },
    // Applies all the drawer's checkbox changes at once (Confirm).
    setVisibility(state, { payload }) {
      for (const category of state.categories) {
        for (const widget of category.widgets) {
          if (widget.id in payload) widget.visible = payload[widget.id]
        }
      }
    },
    resetDashboard: () => initialState,
  },
})

export const { addWidget, removeWidget, setVisibility, resetDashboard } = dashboardSlice.actions
export default dashboardSlice.reducer
