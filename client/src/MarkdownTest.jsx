import React, {useState} from 'react'
import Markdown from 'react-markdown'

const dummyMarkdown = `
---
__Advertisement :)__

- __[pica](https://nodeca.github.io/pica/demo/)__ - high quality and fast image
  resize in browser.
- __[babelfish](https://github.com/nodeca/babelfish/)__ - developer friendly
  i18n with plurals support and easy syntax.

You will like those projects!

---

# h1 Heading 8-)
## h2 Heading
### h3 Heading
#### h4 Heading
##### h5 Heading
###### h6 Heading

Here is some JavaScript code:

\`\`\`js
console.log('It works!')
\`\`\`

`

const MarkdownTest = () => {
    const [text, setText] = useState(dummyMarkdown)
  return (
    <Markdown>
        {text}
    </Markdown>
  )
}

export default MarkdownTest