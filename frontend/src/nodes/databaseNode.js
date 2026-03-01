import { useState } from 'react';
import { BaseNode } from './baseNode';

export const DatabaseNode = ({ id, data, selected }) => {
    const [collection, setCollection] = useState(data?.collection || 'users');

    return (
        <BaseNode
            id={id}
            label="Database Query"
            selected={selected}
            leftHandles={[{ id: `${id}-query` }]}
            rightHandles={[{ id: `${id}-results` }]}
        >
            <div className="input-group">
                <label>
                    Collection:
                    <input
                        type="text"
                        value={collection}
                        onChange={(e) => setCollection(e.target.value)}
                    />
                </label>
            </div>
        </BaseNode>
    );
}
