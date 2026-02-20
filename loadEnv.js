import fs from 'fs'

const ENV_PATH = './env.json'

if (fs.existsSync(ENV_PATH)) {
  try {
    const envConfig = JSON.parse(fs.readFileSync(ENV_PATH, 'utf8'))
    Object.keys(envConfig).forEach(key => {
      process.env[key] = envConfig[key]
    })
    console.log('[loadEnv] Loaded env.json successfully')
  } catch (err) {
    console.error('[loadEnv] Failed to parse env.json:', err.message)
  }
} else {
  console.warn('[loadEnv] env.json not found — continuing without it')
}