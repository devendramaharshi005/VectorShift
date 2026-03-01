import { useState, useRef, useEffect } from 'react';
import { BaseNode } from './baseNode';

export const TextNode = ({ id, data, selected }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [variables, setVariables] = useState([]);
  const textareaRef = useRef(null);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  useEffect(() => {
    // Extract variables matching {{ variable_name }}
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const matches = [...currText.matchAll(regex)].map(match => match[1]);

    // De-duplicate variables
    const uniqueVars = [...new Set(matches)];
    setVariables(uniqueVars);

    // Auto-resize textarea and container width
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;

      // Simple width estimation based on character count or let css handle it
      textareaRef.current.style.width = '100%';
    }
  }, [currText]);

  // Create Left Handles for each variable
  const leftHandles = variables.map((variable, index) => ({
    id: `${id}-var-${variable}`
  }));

  return (
    <BaseNode
      id={id}
      label="Text"
      selected={selected}
      leftHandles={leftHandles}
      rightHandles={[{ id: `${id}-output` }]}
      style={{ minWidth: 200, width: 'auto' }}
    >
      <div className="input-group">
        <label>
          Text:
          <textarea
            ref={textareaRef}
            className="nodrag text-node-input"
            value={currText}
            onChange={handleTextChange}
            rows={1}
            style={{ overflow: 'hidden', resize: 'none', minHeight: '40px', boxSizing: 'border-box' }}
          />
        </label>
      </div>
    </BaseNode>
  );
}
