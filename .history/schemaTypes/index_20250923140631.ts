import {defineConfig} from 'sanity'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'My Project',

  projectId: 'your_project_id',
  dataset: 'production',

  schema: {
    types: schemaTypes,
  },
})
