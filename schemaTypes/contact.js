export default {
  name: 'contact',
  title: 'Contact Section',
  type: 'document',
  fields: [
    {
      name: 'email',
      title: 'Email',
      type: 'string'
    },
    {
      name: 'phone',
      title: 'Phone Number',
      type: 'string'
    },
    {
      name: 'location',
      title: 'Location',
      type: 'string'
    },
    {
      name: 'linkedin',
      title: 'LinkedIn URL',
      type: 'url'
    },
    {
      name: 'resume',
      title: 'Resume Link',
      type: 'url'
    },
    {
      name: 'ctaTitle',
      title: 'CTA Title',
      type: 'string'
    },
    {
      name: 'ctaDescription',
      title: 'CTA Description',
      type: 'text'
    }
  ]
}