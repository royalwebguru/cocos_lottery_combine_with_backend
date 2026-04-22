import { _decorator, Component, Node, Button, Label, EditBox, Color, Sprite } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('BetPanel')
export class BetPanel extends Component {

    @property(Button) mainButton: Button | null = null;
    @property(Label) mainButtonLabel: Label | null = null;
    @property(EditBox) betAmountEdit: EditBox | null = null;
    @property(EditBox) crashValueEdit: EditBox | null = null;
    @property(Sprite) buttonSprite: Sprite | null = null;

    @property(Button) halfButton: Button | null = null;
    @property(Button) doubleButton: Button | null = null;
    @property(Button) minusButton: Button | null = null;
    @property(Button) plusButton: Button | null = null;

    public isConfirmed = false;
    public hasCashedOut = false;
    private isCashOutMode = false;
    private isWaitingServer = false;

    private normalColor = new Color(200, 200, 200);
    private greenColor = new Color(50, 200, 100);
    private redColor = new Color(220, 80, 80);
    private yellowColor = new Color(230, 180, 40);

    start() {
        this.resetPanel();

        this.halfButton?.node.on(Button.EventType.CLICK, this.onHalf, this);
        this.doubleButton?.node.on(Button.EventType.CLICK, this.onDouble, this);
        this.minusButton?.node.on(Button.EventType.CLICK, this.onMinus, this);
        this.plusButton?.node.on(Button.EventType.CLICK, this.onPlus, this);

        this.mainButton?.node.on(Button.EventType.CLICK, this.onMainButtonClicked, this);
    }

    public onMainButtonClicked() {
        console.log(this.isConfirmed, "this.isConfirmed");

        if (this.isWaitingServer) return;

        if (!this.isConfirmed) {
            this.sendBetToServer();
        }
        else if (this.isConfirmed && !this.isCashOutMode) {
            this.cancelBet();
        }
        else if (this.isCashOutMode && !this.hasCashedOut) {
            this.node.emit("cashOut", this);
        }
    }

    // =============================
    // SEND BET TO SERVER
    // =============================

    private sendBetToServer() {

        const amount = this.getBetAmount();
        const crash = this.getCrashValue();

        if (amount <= 0 || crash <= 1) {
            console.log("Bet Amount should be Integer");
        }

        this.isWaitingServer = true;

        this.mainButtonLabel!.string = "Waiting...";
        this.setButtonColor(this.yellowColor);
        this.setInputsEnabled(false);

        // 🔥 Emit to RocketCrashGame
        this.node.emit("placeBet", this);
    }

    // =============================
    // SERVER CONFIRMED
    // =============================

    public confirmFromServer() {
        
        this.isConfirmed = true;
        this.isWaitingServer = false;
        this.hasCashedOut = false;
        this.isCashOutMode = false;

        this.mainButtonLabel!.string = "Cancel";
        this.setButtonColor(this.redColor);
        this.setInputsEnabled(true);
    }

    public rejectFromServer() {
        this.resetPanel(true);
    }

    // =============================
    // CANCEL
    // =============================

    private cancelBet() {
        this.isConfirmed = false;
        this.isCashOutMode = false;
        this.hasCashedOut = false;

        this.mainButtonLabel!.string = "Bet";
        this.setButtonColor(this.normalColor);
        this.setInputsEnabled(true);
    }

    // =============================
    // CASHOUT MODE
    // =============================

    public activateCashOut() {
        if (!this.isConfirmed || this.hasCashedOut) return;

        this.isCashOutMode = true;
        this.mainButtonLabel!.string = "Cash Out";
        this.setButtonColor(this.greenColor);

        if (this.mainButton)
            this.mainButton.interactable = true;
    }

    public setCashOutResult(winAmount: number) {
        this.hasCashedOut = true;

        this.mainButtonLabel!.string = `Won ${winAmount.toFixed(2)}`;
        this.setButtonColor(this.greenColor);

        if (this.mainButton)
            this.mainButton.interactable = false;

        this.setInputsEnabled(false);
    }

    // =============================
    // RESET
    // =============================

    public resetPanel(enableInputs: boolean = false) {
        this.isConfirmed = false;
        this.isCashOutMode = false;
        this.hasCashedOut = false;
        this.isWaitingServer = false;

        if (this.mainButtonLabel)
            this.mainButtonLabel.string = "Bet";

        this.setButtonColor(this.normalColor);

        if (this.mainButton)
            this.mainButton.interactable = enableInputs;

        this.setInputsEnabled(enableInputs);
    }

    public setInputsEnabled(enabled: boolean) {

        if (this.betAmountEdit) this.betAmountEdit.enabled = enabled;
        if (this.crashValueEdit) this.crashValueEdit.enabled = enabled;

        if (this.halfButton) this.halfButton.interactable = enabled;
        if (this.doubleButton) this.doubleButton.interactable = enabled;
        if (this.minusButton) this.minusButton.interactable = enabled;
        if (this.plusButton) this.plusButton.interactable = enabled;

        if (this.mainButton) this.mainButton.interactable = enabled;
    }

    private setButtonColor(color: Color) {
        if (this.buttonSprite)
            this.buttonSprite.color = color;
    }

    // =============================
    // QUICK BUTTONS
    // =============================

    private onHalf() {
        this.setBetAmount(this.getBetAmount() / 2);
    }

    private onDouble() {
        this.setBetAmount(this.getBetAmount() * 2);
    }

    private onMinus() {
        const step = this.getCrashValue() >= 2 ? 1 : 0.1;
        this.setCrashValue(this.getCrashValue() - step);
    }

    private onPlus() {
        const step = this.getCrashValue() >= 2 ? 1 : 0.1;
        this.setCrashValue(this.getCrashValue() + step);
    }

    // =============================
    // GETTERS / SETTERS
    // =============================

    public getBetAmount(): number {
        return parseFloat(this.betAmountEdit?.string || "0");
    }

    public setBetAmount(amount: number) {
        if (amount < 1) amount = 1;
        this.betAmountEdit!.string = Math.floor(amount).toString();
    }

    public getCrashValue(): number {
        return parseFloat(this.crashValueEdit?.string || "100");
    }

    public setCrashValue(value: number) {
        if (value < 1) value = 1;
        if (value > 100) value = 100;
        this.crashValueEdit!.string = value.toFixed(2);
    }

    public markCashedOut() {
        this.hasCashedOut = true;
        this.setInputsEnabled(false);
    }
}