export default {
  name: 'tag',
  title: 'Tags (Skills / Applications / Assets)',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string' },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Applications', value: 'applications' },
          { title: 'Technical Skills', value: 'technical' },
          { title: 'Personal Assets', value: 'personal' }
        ]
      }
    }
  ]
}