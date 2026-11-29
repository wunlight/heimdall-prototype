import { defineStore } from 'pinia'

export const useColorStore = defineStore('spatial-color', {
  state: () => ({
    colors: {} as Record<string, string>,
  }),

  getters: {
    colorOf: (state) => (id: string) => state.colors[id],
  },

  actions: {
    setColor(id: string, color: string) {
      this.colors[id] = color
    },

    setManyColors(entries: Record<string, string>) {
      Object.assign(this.colors, entries)
    },

    reset() {
      this.colors = {}
    },
  },
})
