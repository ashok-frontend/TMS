import { spawn, spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const children = new Set()
let shuttingDown = false

function stopChildren(exitCode = 0) {
  if (shuttingDown) {
    return
  }

  shuttingDown = true
  for (const child of children) {
    if (child.exitCode === null) {
      child.kill()
    }
  }

  process.exitCode = exitCode
}

function startProcess(command, args, options = {}) {
  const child = spawn(command, args, {
    cwd: options.cwd ?? root,
    stdio: 'inherit',
    env: options.env ?? process.env,
  })

  children.add(child)
  child.once('error', (error) => {
    process.stderr.write(`Could not start ${command}: ${error.message}\n`)
    stopChildren(1)
  })
  child.once('exit', (code) => {
    children.delete(child)
    if (!shuttingDown) {
      stopChildren(code ?? 1)
    }
  })

  return child
}

function buildApi() {
  const result = spawnSync(
    'dotnet',
    ['build', 'backend/TMS.Api/TMS.Api.csproj'],
    { cwd: root, stdio: 'inherit' },
  )

  if (result.error) {
    throw new Error(`Could not build the .NET API: ${result.error.message}`)
  }

  if (result.status !== 0) {
    throw new Error(`The .NET API build exited with code ${result.status}.`)
  }
}

async function isApiReady() {
  try {
    const response = await fetch('http://localhost:5000/api/health', {
      signal: AbortSignal.timeout(1000),
    })
    return response.ok
  } catch {
    return false
  }
}

async function waitForApi(api) {
  for (let attempt = 0; attempt < 120; attempt += 1) {
    if (api.exitCode !== null || shuttingDown) {
      throw new Error('The .NET API exited before it became ready.')
    }

    if (await isApiReady()) {
      return
    }

    await new Promise((resolve) => setTimeout(resolve, 500))
  }

  throw new Error('The .NET API did not become ready within 60 seconds.')
}

process.once('SIGINT', () => stopChildren(0))
process.once('SIGTERM', () => stopChildren(0))

try {
  if (await isApiReady()) {
    process.stdout.write('Using the already-running .NET API at http://localhost:5000.\n')
  } else {
    buildApi()
    const api = startProcess(
      path.join(root, 'backend', 'TMS.Api', 'bin', 'Debug', 'net10.0', 'TMS.Api.exe'),
      [],
      {
        cwd: path.join(root, 'backend', 'TMS.Api'),
        env: {
          ...process.env,
          ASPNETCORE_ENVIRONMENT:
            process.env.ASPNETCORE_ENVIRONMENT ?? 'Development',
          ASPNETCORE_URLS: 'http://localhost:5000',
        },
      },
    )
    await waitForApi(api)
  }

  startProcess(process.execPath, [
    'node_modules/webpack-cli/bin/cli.js',
    'serve',
    '--mode',
    'development',
    ...process.argv.slice(2),
  ])
} catch (error) {
  process.stderr.write(`${error.message}\n`)
  stopChildren(1)
}
