import React from 'react'
import Form from './form'

const App = () => {
  return (
    <div>
      <h1>AI Blog Topics</h1>
      <ul>
        <li>Introduction to Artificial Intelligence</li>
        <li>Machine Learning Basics</li>
        <li>Transformer</li>
        <li>Natural Language Processing</li>
        <li>RAG</li>
        <li>AI Ethics and Responsible Use</li>
        <Form/>
      </ul>
    </div>
  )
}

export default App
