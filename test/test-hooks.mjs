// Lets node --test import the .tsx emails and "@/" paths the route uses.
import { existsSync, readFileSync } from 'node:fs'
import { registerHooks } from 'node:module'
import { fileURLToPath, pathToFileURL } from 'node:url'
import ts from 'typescript'

const src = new URL('../src/', import.meta.url)

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('@/') || (specifier.startsWith('.') && context.parentURL?.startsWith(src.href))) {
      const base = specifier.startsWith('@/') ? new URL(specifier.slice(2), src) : new URL(specifier, context.parentURL)
      const file = ['', '.ts', '.tsx']
        .map((ext) => fileURLToPath(base) + ext)
        .find((path) => /\.(tsx?|json)$/.test(path) && existsSync(path))
      if (file) return { url: pathToFileURL(file).href, shortCircuit: true }
    }
    return nextResolve(specifier, context)
  },
  load(url, context, nextLoad) {
    if (!url.startsWith(src.href)) return nextLoad(url, context)
    const path = fileURLToPath(url)
    if (path.endsWith('.json')) {
      return { format: 'module', source: `export default ${readFileSync(path, 'utf8')}`, shortCircuit: true }
    }
    const { outputText } = ts.transpileModule(readFileSync(path, 'utf8'), {
      fileName: path,
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
    })
    return { format: 'module', source: outputText, shortCircuit: true }
  },
})
