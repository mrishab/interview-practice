import { parseSSML, ssmlNodeToText } from './ssml'

// Interview exercise: intentionally unimplemented — candidates implement these.
// Marked pending so CI stays green; see AGENTS.md.

// SSML -> SSMLNodes
describe('parseSSML', () => {
  describe('positive', () => {
    it.todo('should parse tags with no text content or attributes')
    it.todo('should parse tags with attributes')
    it.todo('should parse tags with attributes and text content')
    it.todo('should parse self-closing tag')
    it.todo('should parse self-closing tag with attributes')
  })

  describe('negative', () => {
    it.todo('should throw on tag with no name')
    it.todo('should throw on missing speak tag')
    it.todo('should throw on multiple top level tags or text')
    it.todo('should throw on missing or invalid SSML opening and closing tags')
    it.todo('should throw on invalid tag attributes')
  })
})

/// SSMLNodes -> Text
describe('ssmlNodeToText', () => {
  it.todo('Correctly converts SSMLNodes to text')
})
