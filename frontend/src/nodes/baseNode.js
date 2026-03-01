import { Handle, Position } from "reactflow";
import "../index.css";

export const BaseNode = ({ id, label, selected, children, leftHandles = [], rightHandles = [], style = {} }) => {
  return (
    <div className={`node-container ${selected ? "node-selected" : ""}`} style={style}>
      {leftHandles.map((handle, index) => (
        <Handle
          key={`${id}-left-${index}`}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={handle.style || { top: `${((index + 1) * 100) / (leftHandles.length + 1)}%` }}
        />
      ))}
      
      <div className="node-header">
        <span className="node-title">{label}</span>
      </div>
      
      <div className="node-content">
        {children}
      </div>

      {rightHandles.map((handle, index) => (
        <Handle
          key={`${id}-right-${index}`}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={handle.style || { top: `${((index + 1) * 100) / (rightHandles.length + 1)}%` }}
        />
      ))}
    </div>
  );
};
