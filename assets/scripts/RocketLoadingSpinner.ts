import { _decorator, Component, Graphics, Color, Label } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('RocketLoadingSpinner')
export class RocketLoadingSpinner extends Component {

    @property
    radius = 75;

    @property
    lineWidth = 3;

    @property
    duration = 5;

    private graphics: Graphics | null = null;
    private loadingLabel: Label | null = null;

    private elapsed = 0;
    private progress = 0;
    private completed = false;

    private customMessage: string = "Starting in";
    private endMessage: string = "Go!";

    private gold = new Color(255, 200, 40);

    onLoad() {
        const circleNode = this.node.getChildByName("CircleSpinner");
        const labelNode = this.node.getChildByName("LoadingLabel");

        this.graphics = circleNode?.getComponent(Graphics) || null;
        this.loadingLabel = labelNode?.getComponent(Label) || null;
    }

    // 🔥 Start spinner with dynamic duration & text
    public startWithDuration(duration: number, beforeText?: string, endText?: string) {
        this.duration = duration;
        this.customMessage = beforeText || "Starting in";
        this.endMessage = endText || "Go!";

        this.reset();
        this.node.active = true;
    }

    public show() {
        this.node.active = true;
        this.reset();
    }

    public hide() {
        this.node.active = false;
    }

    public reset() {
        this.elapsed = 0;
        this.progress = 0;
        this.completed = false;
    }

    update(dt: number) {

        if (!this.graphics || this.completed) return;

        this.elapsed += dt;
        this.progress = (this.elapsed / this.duration) * 360;

        const remain = Math.max(0, this.duration - this.elapsed);

        if (this.loadingLabel) {
            this.loadingLabel.string =
                `${this.customMessage} ${remain.toFixed(1)}s`;
        }

        if (this.progress >= 360) {
            this.progress = 360;
            this.completed = true;

            if (this.loadingLabel) {
                this.loadingLabel.string = this.endMessage;
            }

            // 🔥 Notify game
            this.node.emit("spinner-finished");
        }

        this.draw();
    }

    private draw() {
        if (!this.graphics) return;

        this.graphics.clear();

        const startAngle = Math.PI / 2;
        const endAngle = startAngle - (this.progress * Math.PI) / 180;

        this.graphics.lineWidth = this.lineWidth;
        this.graphics.strokeColor = this.gold;
        this.graphics.arc(0, 0, this.radius, startAngle, endAngle, false);
        this.graphics.stroke();
    }
}