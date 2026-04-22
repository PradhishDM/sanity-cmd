export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'title', title: 'Project Title', type: 'string' },
    { name: 'category', title: 'Category', type: 'string' },
    { name: 'image', title: 'Project Image', type: 'image' },
    { name: 'goal', title: 'Project Goal', type: 'text' },
    { name: 'techniques', title: 'Key Techniques', type: 'text' },
    { name: 'impact', title: 'Impact & Findings', type: 'text' },
    { name: 'link', title: 'Project Link', type: 'url' }
  ]
}