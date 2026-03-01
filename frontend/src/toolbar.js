// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="toolbar-container">
            <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>
                Pipeline Components
            </span>
            <div className="toolbar-nodes">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='api' label='API Request' />
                <DraggableNode type='database' label='Database' />
                <DraggableNode type='condition' label='Condition' />
                <DraggableNode type='note' label='Note' />
            </div>
        </div>
    );
};
