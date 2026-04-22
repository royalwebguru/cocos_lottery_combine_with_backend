import { _decorator, Component, Node, Button, Label, UITransform, Color , Vec3} from 'cc';
import { SocketManager } from './SocketManager';
const { ccclass, property } = _decorator;

interface userBalanceType{
    id:number,
    currency: string,
    amount: string
}

@ccclass('UserBalance')
export class UserBalance extends Component {

    @property(Node)
    dropdownButton = null;

    @property(Node)
    optionsPanel = null;

    optionsData:any[] = [];
    selectedCurrencyId: number = 0;
    selectedCurrency:string | null = null;

    start() {
        this.optionsPanel.active = false;

        this.dropdownButton.getComponent(Button).node.on('click', () => {
            this.optionsPanel.active = !this.optionsPanel.active;
        });

        this.generateOptions();
        this.initSocketListeners();
    }

    setBalances(balances:any[]) {

        this.optionsData = balances;
    
        this.generateOptions();
        this.setDefaultSelection();
    
    }

    initSocketListeners() {
        const socketManager = SocketManager.getInstance();

        // Listen for initial balances sent on connection
        socketManager.on("user-balances", (data: any) => {
            this.optionsData = data.balances;
            this.generateOptions();
            this.setDefaultSelection();
        });

        // Listen for betAccepted events that include updated balances
        socketManager.on("betAccepted", (data: any) => {
            if (data.balances) {
                this.optionsData = data.balances;
                this.generateOptions();
                this.setDefaultSelection();
            }
        });

    }

    generateOptions() {
        this.optionsPanel.removeAllChildren();

        const panelWidth = this.optionsPanel.getComponent(UITransform).width;

        this.optionsData.forEach(option => {
            let optionNode = new Node(`${option.currency}-${option.amount}`);

            // Set size
            let transform = optionNode.addComponent(UITransform);
            console.log(panelWidth,"::::::::::::::::")
            transform.setContentSize(panelWidth, 40);

            // Label
            let label = optionNode.addComponent(Label);
            label.string = `${option.currency} - ${option.amount}`;
            label.color = new Color(0,0,255);
            label.fontSize = 20; // set font size
            label.horizontalAlign = Label.HorizontalAlign.CENTER; // LEFT, CENTER, RIGHT
            label.verticalAlign = Label.VerticalAlign.CENTER; // TOP, CENTER, BOTTOM

            // Button
            let btn = optionNode.addComponent(Button);
            btn.node.on('click', () => this.selectOption(option));

            btn.node.on(Node.EventType.MOUSE_ENTER, () => {
                label.color = new Color(255, 0, 0); // change text color on hover
                optionNode.scale = new Vec3(1.05, 1.05, 1); // slightly enlarge
            });
            
            btn.node.on(Node.EventType.MOUSE_LEAVE, () => {
                label.color = new Color(0, 0, 255); // revert color
                optionNode.scale = new Vec3(1, 1, 1);
            });

            optionNode.setParent(this.optionsPanel);
        });
    }

    selectOption(selected:userBalanceType) {
        this.selectedCurrency = selected.currency; // store currency
        this.selectedCurrencyId = selected.id;    // store id

        this.dropdownButton.getComponentInChildren(Label).string = `${selected.currency} - ${selected.amount}`;
        this.optionsPanel.active = false;
    }
    getSelectedBalance(): userBalanceType | null {
        const selected = this.optionsData.find(b => b.id === this.selectedCurrencyId);
        return selected ? selected : null;
    }
    private setDefaultSelection() {
        if (this.optionsData.length === 0) return;
    
        // If nothing selected yet OR selected currency no longer exists
        const existing = this.optionsData.find(
            b => b.id === this.selectedCurrencyId
        );
    
        const defaultOption = existing || this.optionsData[0];
    
        this.selectedCurrencyId = defaultOption.id;
        this.selectedCurrency = defaultOption.currency;
    
        // Update dropdown button label
        const label = this.dropdownButton.getComponentInChildren(Label);
        if (label) {
            label.string = `${defaultOption.currency} - ${defaultOption.amount}`;
        }
    }
}