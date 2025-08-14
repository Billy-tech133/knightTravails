//graph representation

function knightMoves(knight={x:0, y:0}, target={x:7, y:7}) {


const directions = [
        { x: 2, y: 1 }, { x: 2, y: -1 },
        { x: -2, y: 1 }, { x: -2, y: -1 },
        { x: 1, y: 2 }, { x: 1, y: -2 },
        { x: -1, y: 2 }, { x: -1, y: -2 }
    ];

 const queue = [];

 const visited = new Set();
 queue.push({position: knight, moves: 0, path:[knight]});


 while (queue.length > 0) {
    const current = queue.shift();
    const pos = `${current.position.x}, ${current.position.y}`
    if (visited.has(pos)) continue;
    visited.add(pos);
    if (current.position.x === target.x && current.position.y === target.y) {
        return `You made ${current.moves} moves to reach the target position (${target.x}, ${target.y}) Here is your path: ${current.path.map(p => `(${p.x}, ${p.y})`).join(' -> ')}`;  
    }
    if (current.moves > 6) {
        continue
    }
    for (const direction of directions) {
        const newPosition = {
            x: current.position.x + direction.x,
            y: current.position.y + direction.y
        };

        if (newPosition.x >= 0 && newPosition.x < 8 && newPosition.y >= 0 && newPosition.y < 8) {
            queue.push({position: newPosition, moves: current.moves + 1,  path: [...current.path, {x: newPosition.x, y: newPosition.y}]});
        }
    }  
 }
 return -1;
}

console.log(knightMoves({x: 3, y: 3}, {x: 4, y: 3})); // Output: 6
