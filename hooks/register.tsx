import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Night sky for the surfaces, lamplight for the accent.
const { theme, problems } = makeColors({
  label: 'Winter castle',
  only: 'dark',
  roles: { accent: '#e0a93a', danger: '#d8455a', success: '#4fa36c', warning: '#e07b2e', pro: '#8f9bf0' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0b1230',
        'surface-1': '#111939',
        'surface-2': '#172042',
        'surface-3': '#1c264a',
        'text-primary': '#f1f3ff',
        'text-secondary': '#cdd3f0',
        'text-muted': '#a7afd6',
      },
    },
  },
})

export const LOOK: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'castle', glass: { blur: 2, tint: '#0b1230', opacity: 0.6 } },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.props.scene !== 'castle' || (e.surface !== 'desktop' && e.surface !== 'mobile')) {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Snow falling on a pixel-art castle at Christmas" isInteractive />
  })
}
