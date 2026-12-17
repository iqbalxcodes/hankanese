import react from '@vitejs/plugin-react'
export default { base: './', build: { assetsInlineLimit: 10000000 }, plugins: [react()] }