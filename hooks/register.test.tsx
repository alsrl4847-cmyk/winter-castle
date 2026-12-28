import { expect, test } from 'claude-code/testing'

test('sets the look, and draws the castle on desktop and mobile', async ($, on) => {
  let sent: unknown
  on('theme.set', (_, e) => {
    sent = e
    return { value: { isDrawn: true as const } }
  })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(JSON.stringify(sent).includes('castle')).toBe(true)

  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({
      plugin: 'winter-castle', component: 'Backdrop', requestId: 'backdrop', surface, props: { scene: 'castle' },
    } as never)
    expect((await ui.find({ type: 'Svg' })) !== undefined).toBe(true)
    await ui.unmount()
  }
})
