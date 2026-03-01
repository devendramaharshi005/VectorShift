import { useState } from 'react';
import { BaseNode } from './baseNode';

export const APINode = ({ id, data, selected }) => {
    const [method, setMethod] = useState(data?.method || 'GET');
    const [url, setUrl] = useState(data?.url || 'https://api.example.com');

    return (
        <BaseNode
            id={id}
            label="API Request"
            selected={selected}
            leftHandles={[{ id: `${id}-params` }, { id: `${id}-body` }]}
            rightHandles={[{ id: `${id}-response` }, { id: `${id}-error` }]}
        >
            <div className="input-group">
                <label>
                    Method:
                    <select value={method} onChange={(e) => setMethod(e.target.value)}>
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="DELETE">DELETE</option>
                    </select>
                </label>
                <label>
                    URL:
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />
                </label>
            </div>
        </BaseNode>
    );
}
