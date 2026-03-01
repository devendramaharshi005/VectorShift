import { useState } from 'react';
import { BaseNode } from './baseNode';

export const ConditionNode = ({ id, data, selected }) => {
    const [operator, setOperator] = useState(data?.operator || '==');

    return (
        <BaseNode
            id={id}
            label="Condition"
            selected={selected}
            leftHandles={[{ id: `${id}-val1` }, { id: `${id}-val2` }]}
            rightHandles={[{ id: `${id}-true` }, { id: `${id}-false` }]}
        >
            <div className="input-group">
                <label>
                    Operator:
                    <select value={operator} onChange={(e) => setOperator(e.target.value)}>
                        <option value="==">==</option>
                        <option value="!=">!=</option>
                        <option value=">">&gt;</option>
                        <option value="<">&lt;</option>
                    </select>
                </label>
            </div>
        </BaseNode>
    );
}
