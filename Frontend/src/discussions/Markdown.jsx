import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import 'highlight.js/styles/github.css'
import './markdown.css'

export default function Markdown({ children }) {
  return <div className="discussion-markdown">
    <ReactMarkdown skipHtml rehypePlugins={[rehypeHighlight]} components={{
      img: ({ alt }) => <span>{alt}</span>,
    }}>{children}</ReactMarkdown>
  </div>
}
