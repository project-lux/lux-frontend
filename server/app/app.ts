import path from 'path'

import cors from 'cors'
import express from 'express'
import compression from 'compression'

import * as env from '../config/env.js'
import * as log from '../lib/log.js'

const currentDir = import.meta.dirname

export type AppConfig = {
  port: number
}

const robotsProd = `User-agent: Twitterbot
Disallow:

User-agent: *
Disallow: /view/results/
`

const robotsNonProd = `User-agent: *
Disallow: /
`

class App {
  port: number

  constructor(config: AppConfig) {
    this.port = config.port
  }

  run(): void {
    const { port } = this
    const exp = express()
    exp.use(cors())
    exp.use(compression())
    exp.use(express.static('public'))

    exp.get('/health', (req: express.Request, res: express.Response) => {
      res.json({
        status: 'ok',
      })
    })

    // /env is fetched before WAF verification starts, so it must never be
    // challenged.
    exp.get('/env', (req: express.Request, res: express.Response) => {
      res.json({
        version: env.version,
        dataApiBaseUrl: env.dataApiBaseUrl,
        cmsApiBaseUrl: env.cmsApiBaseUrl,
        wikidataImagePathname: env.wikidataImagePathname,
        luxWikidataManifestPrefix: env.luxWikidataManifestPrefix,
        luxFeedbackUrl: env.luxFeedbackUrl,
        luxEnv: env.luxEnv,
        maintenanceMode: env.maintenanceMode,
        maintenanceMessage: env.maintenanceMessage,
        cacheViewerMode: env.cacheViewerMode,
        bugherdApiKey: env.bugherdApiKey,
        broadcastSearchAllowedOrigins: env.broadcastSearchAllowedOrigins,
        useWafChallenge: env.useWafChallenge,
        wafChallengeScriptUrl: env.wafChallengeScriptUrl,
        wafContactUrl: env.wafContactUrl,
      })
    })

    exp.get('/robots.txt', (req: express.Request, res: express.Response) => {
      let text = robotsNonProd

      if (env.luxEnv === 'production') {
        text = robotsProd
      }
      res.type('text/plain').send(text)
    })

    exp.use((req: express.Request, res: express.Response) => {
      res.sendFile(path.join(currentDir, '..', 'public', 'index.html'))
    })

    exp.listen(port, () => {
      log.info(`Listening on port ${port}`)
    })
  }
}

export function newApp(config: AppConfig): App {
  const app = new App(config)
  return app
}
