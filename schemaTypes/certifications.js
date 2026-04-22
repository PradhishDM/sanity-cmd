export default {
  name: 'certification',
  title: 'Certifications',
  type: 'document',
  fields: [
    { name: 'name', title: 'Certificate Name', type: 'string' },
    { name: 'issuer', title: 'Issuer', type: 'string' },
    { name: 'date', title: 'Date', type: 'string' },
    { name: 'link', title: 'Certificate Link', type: 'url' },
    { name: 'image', title: 'Certificate Image', type: 'image' },
    { name: 'featured', title: 'Highlight?', type: 'boolean' },
    { name: 'order', title: 'Display Order', type: 'number' }
  ]
}