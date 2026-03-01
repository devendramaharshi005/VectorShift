import { useState } from 'react';
import { BaseNode } from './baseNode';

export const NoteNode = ({ id, data, selected }) => {
    const [note, setNote] = useState(data?.note || 'Add a note here...');

    return (
        <BaseNode
            id={id}
            label="Note"
            selected={selected}
            leftHandles={[]}
            rightHandles={[]}
            style={{ backgroundColor: '#fff9c4' }}
        >
            <div className="input-group" style={{ height: '100%' }}>
                <textarea
                    className="nodrag text-node-input"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    rows={3}
                    style={{ width: '100%', border: 'none', background: 'transparent' }}
                />
            </div>
        </BaseNode>
    );
}
