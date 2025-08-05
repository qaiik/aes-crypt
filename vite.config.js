import { defineConfig } from 'vite'
import path from 'path'
import fg from 'fast-glob'

const htmlFiles = fg.sync('src/**/*.html')

const input = htmlFiles.reduce((entries, file) => {
  // Remove 'src/' prefix and normalize slashes
  let name = path.relative('src', file).split(path.sep).join('/')
  
  entries[name] = path.resolve(__dirname, file)
  return entries
}, {})

// Debug output for input entries
console.log('Rollup input entries:', input)

export default defineConfig({
  build: {
    rollupOptions: {
      input
    }
  }
})
