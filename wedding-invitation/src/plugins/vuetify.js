import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import { md3 } from 'vuetify/blueprints'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  blueprint: md3,

  theme: {
    defaultTheme: 'wedding',

    themes: {
      wedding: {
        dark: false,

        colors: {
          primary: '#8E9B82',
          secondary: '#C8B49A',
          accent: '#B79C74',

          background: '#F7F4EF',
          surface: '#EFE9E0',

          success: '#6F7965',
          warning: '#C8B49A',
          error: '#B3261E',

          'on-primary': '#FFFFFF',
          'on-secondary': '#4D4A46',
          'on-surface': '#4D4A46',
          'on-background': '#4D4A46',
        },
      },
    },
  },
})