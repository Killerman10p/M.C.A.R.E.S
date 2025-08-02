import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MaterialBuilder() {
  const sceneRef = useRef();
  const [dimensions, setDimensions] = useState({
    width: 2,
    height: 2,
    depth: 2,
    material: 'plastic'
  });
  
  useEffect(() => {
    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    
    // Initial material cube
    const geometry = new THREE.BoxGeometry(dimensions.width, dimensions.height, dimensions.depth);
    const material = new THREE.MeshBasicMaterial({ 
      color: dimensions.material === 'plastic' ? 0x00ff00 : 
            dimensions.material === 'metal' ? 0x888888 : 0x333333
    });
    const cube = new THREE.Mesh(geometry, material);
    scene.add(cube);
    
    // Render loop
    function animate() {
      requestAnimationFrame(animate);
      cube.rotation.x += 0.01;
      cube.rotation.y += 0.01;
      renderer.render(scene, camera);
    }
    
    // Event listeners
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    
    // Initialization
    renderer.setSize(window.innerWidth, window.innerHeight);
    sceneRef.current.appendChild(renderer.domElement);
    camera.position.z = 5;
    animate();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      sceneRef.current.removeChild(renderer.domElement);
    };
  }, [dimensions]);

  const handleChange = (field, value) => {
    setDimensions(prev => ({
      ...prev,
      [field]: field === 'material' ? value : Number(value)
    }));
  };

  return (
    <div className="material-editor">
      <div ref={sceneRef} className="three-scene" />
      <div className="dimension-controls">
        <div className="dimension-input">
          <label>Width:</label>
          <input 
            type="number" 
            value={dimensions.width}
            onChange={(e) => handleChange('width', e.target.value)}
          />
        </div>
        <div className="dimension-input">
          <label>Height:</label>
          <input 
            type="number" 
            value={dimensions.height}
            onChange={(e) => handleChange('height', e.target.value)}
          />
        </div>
        <div className="dimension-input">
          <label>Depth:</label>
          <input 
            type="number" 
            value={dimensions.depth}
            onChange={(e) => handleChange('depth', e.target.value)}
          />
        </div>
        <div className="material-select">
          <label>Material:</label>
          <select 
            value={dimensions.material}
            onChange={(e) => handleChange('material', e.target.value)}
          >
            <option value="plastic">Plastic</option>
            <option value="metal">Metal</option>
            <option value="carbon">Carbon Fiber</option>
          </select>
        </div>
      </div>
    </div>
  );
}