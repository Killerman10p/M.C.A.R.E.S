import { useEffect } from 'react';
import { initEasyEDA } from '../lib/easyeda-integration';

export default function CircuitDesigner() {
  useEffect(() => {
    const canvas = document.getElementById('circuit-canvas');
    const designer = initEasyEDA(canvas, {
      snapToGrid: true,
      componentLibrary: 'full',
      realTimeBOM: true
    });

    return () => designer.dispose();
  }, []);

  // Native SVG circuit rendering
  const CircuitDesigner = () => {
    const [nodes, setNodes] = useState([]);
    const [connections, setConnections] = useState([]);
  
    const handleAddComponent = (type) => {
      const newComponent = {
        id: uuid(),
        type,
        position: {x: Math.random()*300, y: Math.random()*200}
      };
      setNodes([...nodes, newComponent]);
    };
  
    return (
      <div className="circuit-canvas">
        <svg>
          {nodes.map(node => (
            <g key={node.id} transform={`translate(${node.position.x},${node.position.y})`}>
              <rect width="40" height="40" fill="#4CAF50" />
            </g>
          ))}
        </svg>
        <button onClick={() => handleAddComponent('resistor')}>Add Resistor</button>
        <button onClick={() => handleAddComponent('capacitor')}>Add Capacitor</button>
      </div>
    );
  };
  return (
    <div className="designer-container">
      <div id="circuit-toolbar">
        <button onClick={() => designer.addComponent('resistor')}>
          Add Resistor
        </button>
        <button onClick={() => designer.addComponent('capacitor')}>
          Add Capacitor
        </button>
      </div>
      <canvas id="circuit-canvas" width={800} height={600} />
    </div>
  );
}