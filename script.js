const SQUARE_SIZE = 15;

function generate_grid(container, dimensions) {
    const totalSquares = dimensions * dimensions;

    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement("div");
        square.classList.add("square");
        container.appendChild(square);
    }

    
}

function setGridWidth(dimensions) {
    const root = document.documentElement;

    root.style.setProperty(
        "--selected-width",
        `${dimensions * SQUARE_SIZE}px`
    );
}

const container = document.querySelector(".container");
const dimensions = prompt("New grid dimensions: ");

setGridWidth(dimensions);
// passing the container into this function makes it more reusable
generate_grid(container, dimensions);