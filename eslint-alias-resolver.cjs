const fs = require('node:fs')
const path = require('node:path')

const EXTENSIONS = ['.ts', '.tsx', '.vue', '.js', '.mjs']
const INDEX_FILES = ['index.ts', 'index.vue', 'index.js']

function resolveCandidate(basePath) {
  if (fs.existsSync(basePath) && fs.statSync(basePath).isFile()) {
    return basePath
  }

  for (const ext of EXTENSIONS) {
    const withExt = `${basePath}${ext}`
    if (fs.existsSync(withExt) && fs.statSync(withExt).isFile()) {
      return withExt
    }
  }

  if (fs.existsSync(basePath) && fs.statSync(basePath).isDirectory()) {
    for (const indexFile of INDEX_FILES) {
      const indexPath = path.join(basePath, indexFile)
      if (fs.existsSync(indexPath) && fs.statSync(indexPath).isFile()) {
        return indexPath
      }
    }
  }

  return null
}

module.exports = {
  interfaceVersion: 2,
  resolve(source, file) {
    let basePath = null

    if (source.startsWith('@/')) {
      basePath = path.resolve(__dirname, 'src', source.slice(2))
    } else if (source.startsWith('./') || source.startsWith('../')) {
      basePath = path.resolve(path.dirname(file), source)
    } else {
      return { found: false }
    }

    const resolved = resolveCandidate(basePath)
    if (!resolved) {
      return { found: false }
    }

    return { found: true, path: resolved }
  },
}
