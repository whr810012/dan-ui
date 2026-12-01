import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import DanUI from '@dandan-ui/ui'
import '@dandan-ui/theme'
import DemoBlock from '../components/DemoBlock.vue'
import SiteAnalytics from './SiteAnalytics.vue'
import './custom.css'

const theme: Theme = {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-bottom': () => h(SiteAnalytics),
    }),
  enhanceApp({ app }) {
    app.use(DanUI)
    app.component('DemoBlock', DemoBlock)
  },
}

export default theme
