import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  theme: {
  extend: {
    animation: {
      float: "float 6s ease-in-out infinite",
      glow: "glow 2s ease-in-out infinite alternate",
    },
    keyframes: {
      float: {
        "0%,100%": { transform: "translateY(0px)" },
        "50%": { transform: "translateY(-20px)" },
      },
      glow: {
        "0%": { boxShadow: "0 0 10px #d7ac38" },
        "100%": { boxShadow: "0 0 25px #d7ac38" },
      },
    },
  },
},
extend: {
  animation: {
    float: "float 6s ease-in-out infinite",
  },
  keyframes: {
    float: {
      "0%,100%": { transform: "translateY(0px)" },
      "50%": { transform: "translateY(-15px)" },
    },
  },
}
})
