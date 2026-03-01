import { useState } from 'react';
import { BaseNode } from './baseNode';

export const MathNode = ({ id, data, selected }) => {
    const [operation, setOperation] = useState(data?.operation || 'add');

    const handleOpChange = (e) => {
        setOperation(e.target.value);
    };

    return (
        <BaseNode
            id={id}
            label="Math Operation"
            selected={selected}
            leftHandles={[{ id: `${id}-a` }, { id: `${id}-b` }]}
            rightHandles={[{ id: `${id}-result` }]}
        >
            <div className="input-group">
                <label>
                    Action:
                    <select value={operation} onChange={handleOpChange}>
                        <option value="add">Add</option>
                        <option value="subtract">Subtract</option>
                        <option value="multiply">Multiply</option>
                        <option value="divide">Divide</option>
                    </select>
                </label>
            </div>
        </BaseNode>
    );
}
