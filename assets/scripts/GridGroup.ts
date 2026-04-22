import { _decorator, Component, Graphics, UITransform, Color, Vec2, RichText } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('GridGroup')
export class GridGroup extends Component {
    @property(Graphics)
    g: Graphics | null = null; // Assign in inspector or fallback to getComponent

    private width = 0;
    private height = 0;
    private values: number[] = [10, 20, 30, 40];

    @property
    maxPoints = 50;  // max points in graph

    @property
    dotSpacing = 5;  // spacing for dotted line

    start(){

    }

    addCrashValue(v: number) {
        this.values.push(v);
        this.updateText();
    }

    updateText() {
        const parts: string[] = [];

        for (let val of this.values) {
            let color = '';

            if (val < 2.0) color = '#ff0000'; // red
            else if (val < 20.0) color = '#00ff00'; // green
            else color = '#ffd700'; // gold

            // Add RichText formatting
            parts.push(`<color=${color}>${val.toFixed(2)}x</color>`);
        }

        // Join with spaces
        // this.value.string = parts.join('  ');
    }

    onEnable() {
        // 1️⃣ Assign Graphics if not assigned in inspector
        if (!this.g) {
            this.g = this.getComponent(Graphics);
        }
        if (!this.g) {
            console.error("Graphics component missing! Add it to the node or assign in inspector.");
            return;
        }

        // 2️⃣ Get UITransform safely
        const ui = this.getComponent(UITransform);
        if (!ui) {
            console.error("UITransform missing on node!");
            return;
        }

        this.width = ui.width;
        this.height = ui.height;

        // 3️⃣ Draw
        this.drawGrid();
        this.drawGraph();
    }

    /** Add a new value to the graph */
    addValue(v: number) {
        this.values.push(v);
        if (this.values.length > this.maxPoints) this.values.shift();
        this.drawGraph();
    }

    /** Draw the grid */
    drawGrid() {
        if (!this.g) return;

        const g = this.g;
        g.clear();

        const originX = -this.width / 2;
        const originY = -this.height / 2;

        // Draw axes
        g.lineWidth = 2;
        g.strokeColor = Color.WHITE;
        g.moveTo(originX, originY);
        g.lineTo(originX + this.width, originY);  // X axis
        g.moveTo(originX, originY);
        g.lineTo(originX, originY + this.height); // Y axis
        g.stroke();

        // Draw grid lines
        g.lineWidth = 1;
        g.strokeColor = new Color(120, 120, 120);

        const xCount = 10; // vertical lines
        const yCount = 5;  // horizontal lines
        const stepX = this.width / xCount;
        const stepY = this.height / yCount;

        for (let i = 1; i < xCount; i++) {
            const x = originX + stepX * i;
            g.moveTo(x, originY);
            g.lineTo(x, originY + this.height);
        }

        for (let i = 1; i < yCount; i++) {
            const y = originY + stepY * i;
            g.moveTo(originX, y);
            g.lineTo(originX + this.width, y);
        }

        g.stroke();
    }

    /** Draw the dotted line graph */
    drawGraph() {
        if (!this.g) return;
        if (this.values.length < 2) return;

        const g = this.g;
        g.lineWidth = 2;
        g.strokeColor = Color.GREEN;

        const originX = -this.width / 2;
        const originY = -this.height / 2;

        const stepX = this.width / (this.maxPoints - 1);
        const scaleY = this.height / 100; // assuming max value = 100

        for (let i = 0; i < this.values.length - 1; i++) {
            const start = new Vec2(originX + stepX * i, originY + this.values[i] * scaleY);
            const end = new Vec2(originX + stepX * (i + 1), originY + this.values[i + 1] * scaleY);

            this.drawDottedLine(start, end, this.dotSpacing);
        }

        g.stroke();
    }

    /** Draw a dotted line between two points */
    drawDottedLine(start: Vec2, end: Vec2, spacing: number) {
        if (!this.g) return;
        const g = this.g;

        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const steps = Math.max(1, Math.floor(dist / spacing)); // avoid division by zero

        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const x = start.x + dx * t;
            const y = start.y + dy * t;

            g.moveTo(x, y);
            g.lineTo(x + 0.1, y + 0.1); // tiny segment to simulate dot
        }
    }

}


