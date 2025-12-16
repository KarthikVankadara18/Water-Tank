function calculateWater() {
    const input = document.getElementById("inputBlocks").value;
    const blocks = input.split(",").map(Number);

    if (blocks.some(n => isNaN(n) || n < 0)) {
        alert("Please enter valid non-negative numbers separated by commas.");
        return;
    }

    const n = blocks.length;
    const leftMax = Array(n).fill(0);
    const rightMax = Array(n).fill(0);
    const water = Array(n).fill(0);

    leftMax[0] = blocks[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], blocks[i]);
    }

    rightMax[n - 1] = blocks[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], blocks[i]);
    }

    let totalWater = 0;
    for (let i = 0; i < n; i++) {
        water[i] = Math.max(0, Math.min(leftMax[i], rightMax[i]) - blocks[i]);
        totalWater += water[i];
    }

    document.getElementById("result").innerText =
        `Total Water Trapped: ${totalWater} units`;

    renderSVG(blocks, water);
}

function renderSVG(blocks, water) {
    const width = 50;
    const maxHeight = Math.max(...blocks, ...water, 10);
    const scale = 20; // height scale multiplier

    let svg = `<svg width="${blocks.length * width}" height="${maxHeight * scale + 50}">`;

    for (let i = 0; i < blocks.length; i++) {

        const blockHeight = blocks[i] * scale;
        const waterHeight = water[i] * scale;
        const x = i * width;

        // Draw block
        svg += `
            <rect x="${x + 5}" y="${maxHeight * scale - blockHeight}" 
                  width="40" height="${blockHeight}" 
                  fill="#f39c12" stroke="#d35400"></rect>
        `;

        // Draw water ABOVE block
        if (waterHeight > 0) {
            svg += `
                <rect x="${x + 5}" 
                      y="${maxHeight * scale - blockHeight - waterHeight}"
                      width="40" height="${waterHeight}" 
                      fill="rgba(52,152,219,0.7)" stroke="#2980b9"></rect>
            `;
        }

        // Label
        svg += `
            <text x="${x + 20}" y="${maxHeight * scale + 20}" 
                  text-anchor="middle" font-size="14">${blocks[i]}</text>
        `;
    }

    svg += `</svg>`;

    document.getElementById("svgContainer").innerHTML = svg;
}

// Initial load
calculateWater();
