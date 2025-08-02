export const validateConnection = (nodes, startId, endId) => {
  const startNode = nodes.find(n => n.id === startId);
  const endNode = nodes.find(n => n.id === endId);
  return startNode && endNode && startNode.type !== endNode.type;
};

export const drawConnection = (startPos, endPos) => {
  return `M ${startPos.x} ${startPos.y} L ${endPos.x} ${endPos.y}`;
};

export const generateConnectorPoints = (node1, node2) => {
  return {
    start: { x: node1.position.x + 30, y: node1.position.y + 20 },
    end: { x: node2.position.x + 30, y: node2.position.y + 20 }
  };
};