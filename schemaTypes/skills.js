export default {
  name: 'skill',
  title: 'Validation Skill',
  type: 'document',
  fields: [
    { name: 'name', title: 'Skill Name', type: 'string' },
    { name: 'level', title: 'Proficiency (%)', type: 'number' },
    { name: 'order', title: 'Display Order', type: 'number' }
  ]
}