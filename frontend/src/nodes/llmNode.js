import { BaseNode } from './baseNode';

export const LLMNode = ({ id, data, selected }) => {
  return (
    <BaseNode
      id={id}
      label="LLM"
      selected={selected}
      leftHandles={[
        { id: `${id}-system`, style: { top: `${100 / 3}%` } },
        { id: `${id}-prompt`, style: { top: `${200 / 3}%` } }
      ]}
      rightHandles={[{ id: `${id}-response` }]}
    >
      <div className="node-text-content">
        <span>This is a LLM.</span>
      </div>
    </BaseNode>
  );
}
