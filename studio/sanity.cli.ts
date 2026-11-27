import { defineCliConfig } from 'sanity/cli'
import { sanityEnv } from './sanity.env'

export default defineCliConfig({
  api: sanityEnv,
  deployment: { appId: 'd34f20xra4x74ui4rr3s9mi9' }
})
