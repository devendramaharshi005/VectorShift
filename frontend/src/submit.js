// submit.js

import { useState } from 'react';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [isOpen, setIsOpen] = useState(false);
    const [responseData, setResponseData] = useState(null);

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            setResponseData(data);
            setIsOpen(true);
        } catch (error) {
            console.error('Error submitting pipeline:', error);
            alert('Failed to submit pipeline. Please check if the backend is running.');
        }
    };

    return (
        <div className="submit-container">
            <button className="submit-btn" type="submit" onClick={handleSubmit}>
                Submit Pipeline
            </button>

            {isOpen && responseData && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h3>Pipeline Analysis</h3>
                        <ul>
                            <li><strong>Number of Nodes:</strong> {responseData.num_nodes}</li>
                            <li><strong>Number of Edges:</strong> {responseData.num_edges}</li>
                            <li><strong>Is DAG:</strong> {responseData.is_dag ? 'Yes' : 'No'}</li>
                        </ul>
                        <button className="modal-close-btn" onClick={() => setIsOpen(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}
