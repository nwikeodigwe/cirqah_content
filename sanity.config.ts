import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'cirqah',

  projectId: import.meta.env.VITE_PROJECT_ID,
  dataset: 'page_content',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
})
