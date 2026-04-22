import { _decorator, Component, UITransform, Color, RichText, ScrollView } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('CrashList')
export class CrashList extends Component {

    @property(RichText)
    valueText: RichText = null!;   // RichText inside ScrollView Content

    @property(ScrollView)
    scrollView: ScrollView = null!;  // Drag ScrollView here

    private values: number[] = [];
    private maxItems: number = 30;

    addCrashValue(v: number) {

        // Keep only last 30 values
        console.log("addCrashValue");
        if (this.values.length >= this.maxItems) {
            this.values.shift();
        }

        this.values.push(v);

        this.updateText();
    }

    updateText() {

        const parts: string[] = [];

        for (let val of this.values) {

            let color = '';

            if (val < 2.0) color = '#ff0000';      // red
            else if (val < 20.0) color = '#00ff00'; // green
            else color = '#ffd700';                // gold

            parts.push(`<color=${color}>${val.toFixed(2)}x</color>`);
        }

        // Join values with spacing
        this.valueText.string = parts.join('  ');

        // Update content width dynamically
        const content = this.scrollView.content!;
        const contentTrans = content.getComponent(UITransform)!;
        const textWidth = this.valueText.node.getComponent(UITransform)!.width;

        const viewWidth = this.scrollView.node.getComponent(UITransform)!.width;

        contentTrans.width = Math.max(textWidth + 50, viewWidth);

        // Always scroll to newest value
        this.scheduleOnce(() => {
            this.scrollView.scrollToRight(0.2);
        }, 0);
    }
}