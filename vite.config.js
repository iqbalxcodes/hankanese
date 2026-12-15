import react from '@vitejs/plugin-react'
export default { base: './', build: { assetsInlineLimit: 20000 }, plugins: [react()] }
