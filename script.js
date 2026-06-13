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
const resetBtn = document.querySelector("button");

// delegate events to every square through the container
// this will persist through different grids because it's applied to the container
container.addEventListener("mouseover", (event) => {
        if (event.target.classList.contains("square")) {
            event.target.classList.add("hovered");
        }
});

resetBtn.addEventListener("click", () => {
    // remove previous grid
    container.textContent = '';

    const dimensions = Number(prompt("New grid dimensions: "));

    if (!dimensions || dimensions < 1 || dimensions > 100) {
        return;
    }

    setGridWidth(dimensions);
    generate_grid(container, dimensions);
});

// initial grid
generate_grid(container, 16);

