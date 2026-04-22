    export default {
  name: 'about',
  title: 'About Section',
  type: 'document',
  fields: [
    {
      name: 'paragraph1',
      title: 'Paragraph 1',
      type: 'text'
    },
   {
  name: 'paragraph2',
  title: 'Paragraph 2',
  type: 'array',
  of: [
    {
      type: 'block',
      styles: [],
      lists: [],
      marks: {
        decorators: [
          { title: 'Strong', value: 'strong' },
          { title: 'Highlight', value: 'highlight' }
        ]
      }
    }
  ]
},
    {
      name: 'paragraph3',
      title: 'Paragraph 3',
      type: 'text'
    },
    {
      name: 'highlight1Title',
      title: 'Highlight 1 Title',
      type: 'string'
    },
    {
      name: 'highlight1Desc',
      title: 'Highlight 1 Description',
      type: 'string'
    },
    {
      name: 'highlight2Title',
      title: 'Highlight 2 Title',
      type: 'string'
    },
    {
      name: 'highlight2Desc',
      title: 'Highlight 2 Description',
      type: 'string'
    },
    {
      name: 'quote',
      title: 'Quote',
      type: 'text'
    },
    {
      name: 'author',
      title: 'Quote Author',
      type: 'string'
    },
    {
      name: 'designation',
      title: 'Author Title',
      type: 'string'
    }
  ]
}