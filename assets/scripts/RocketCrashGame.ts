import {
    _decorator,
    Component,
    Node,
    Label,
    Vec3,
    ParticleSystem2D,
    UITransform
} from 'cc';
import { RocketLoadingSpinner } from './RocketLoadingSpinner';
import { SocketManager } from './SocketManager';
import { BetPanel } from './BetPanel';
import { CrashList } from './CrashList';
import { UserBalance } from './UserBalance';

const { ccclass, property } = _decorator;

@ccclass('RocketCrashGame')
export class RocketCrashGame extends Component {
    @property(RocketLoadingSpinner) loadingSpinner: RocketLoadingSpinner | null = null;
    @property(BetPanel) betOnePanel: BetPanel | null = null;
    @property(BetPanel) betTwoPanel: BetPanel | null = null;
    @property(Node) betAlertNode: Node | null = null;
    @property(Node) gridNode: Node | null = null;
    @property(Label) betAlertLabel: Label | null = null;
    @property(Label) multiplierLabel: Label | null = null;

    @property(Node) rocket: Node | null = null;
    @property(Node) fireNode: Node | null = null;
    @property(Node) smokeNode: Node | null = null;
    @property(Node) explosionNode: Node | null = null;
    @property(Node) crashListNode: Node | null = null;
    @property(UserBalance) userBalanceDropdown: UserBalance | null = null;

    @property
    wsUrl: string = "ws://192.168.189.184:8080";

    @property
    playerId: string = "player_123";

    private crashList: CrashList | null = null;
    private multiplier = 1;
    private crashPoint = 0;
    private running = false;
    private rocketStartPos = new Vec3();
    private time = 0;

    private gridWidth = 0;
    private gridHeight = 0;

    private socket: SocketManager | null = null;

    private readonly GROWTH_RATE = 0.15;

    private serverTimeOffset = 0;
    private roundStartTime = 0;
    private roundId = 0;
    private bettingDurationSec = 5;


    async fakeLogin(username:string){

        const res = await fetch("http://192.168.189.184:3000/fake-login",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({username})
        });
    
        const data = await res.json();
    
        this.playerId = data.playerId;
        console.log(this.playerId, "playerId");
        this.userBalanceDropdown?.setBalances(data.wallets);
    
        this.initSocket();
    }


    start() {
        this.crashList = this.crashListNode?.getComponent(CrashList) ?? null;

        const gridUI = this.gridNode?.getComponent(UITransform);
        if (gridUI) {
            this.gridWidth = gridUI.width;
            this.gridHeight = gridUI.height;
        }

        if (this.rocket) {
            this.rocketStartPos = this.rocket.position.clone();
        }

        [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel?.node.on("cashOut", this.onCashOut, this);
            panel?.node.on("placeBet", this.placeBet, this);
        });

        this.fakeLogin("player_123")
    }

    onDestroy() {
        [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel?.node.off("cashOut", this.onCashOut, this);
            panel?.node.off("placeBet", this.placeBet, this);
        });
    }

    private startClockSync() {

        setInterval(()=>{
    
            const t1 = Date.now();
    
            this.socket?.sendRaw({
                type:"ping",
                t1
            });
    
        }, 5000);
    
    }

    /////////////////////////////////////
    // SOCKET
    /////////////////////////////////////
    private initSocket() {

        this.socket = SocketManager.getInstance();
        this.socket.connect(this.wsUrl);
    
        /////////////////////////////////////
        // WHEN SOCKET CONNECTS
        /////////////////////////////////////
    
        this.socket.on("open", () => {
    
            console.log("WS connected");
    
            // register player (for reconnect sync)
            this.socket?.sendRaw({
                type: "hello",
                playerId: this.playerId
            });
    
            // start latency sync
            this.startClockSync();
        });
    
        /////////////////////////////////////
        // RECONNECT HANDLING
        /////////////////////////////////////
    
        this.socket.on("reconnect", () => {
    
            console.log("WS reconnected");
    
            this.socket?.sendRaw({
                type: "hello",
                playerId: this.playerId
            });
    
        });
    
        /////////////////////////////////////
        // SYNC STATE
        /////////////////////////////////////
    
        this.socket.on("syncState", (data:any)=>{
    
            if (!data) return;
    
            const clientReceiveTime = Date.now();
    
            this.serverTimeOffset =
                (data.serverTime ?? clientReceiveTime) - clientReceiveTime;
            console.log(this.serverTimeOffset, data, data.serverTime, clientReceiveTime )
            this.roundId = Number(data.roundId ?? 0);
            this.roundStartTime = Number(data.roundStartTime ?? 0);
            this.crashPoint = Number(data.crashPoint ?? 0);

            console.log(data,"??????????????????")
            if (Array.isArray(data.balances)) {

                this.userBalanceDropdown?.setBalances(data.balances);
        
            }

    
            if (data.roundState === "waiting") {
    
                const durationSec =
                    Number(data.bettingTime ?? 5000) / 1000;
    
                this.prepareBettingPhase(durationSec > 0 ? durationSec : 5);
    
            }
    
            if (data.roundState === "running") {
    
                const serverNow =
                    Date.now() + this.serverTimeOffset;
    
                const elapsed =
                    Math.max(0, (serverNow - this.roundStartTime) / 1000);
    
                this.time = elapsed;
    
                this.lockBettingUI();
                this.startCrashGame();
            }
    
            /////////////////////////////////////
            // RESTORE PLAYER BETS
            /////////////////////////////////////
    
            if (Array.isArray(data.bets)) {
    
                data.bets.forEach((bet:any)=>{
    
                    const panel = this.getPanelByPanelId(bet.panelId);
                    if (!panel) return;
    
                    panel.confirmFromServer();
    
                    if (data.roundState === "running" && !bet.cashedOut) {
                        panel.activateCashOut();
                    }
    
                    if (bet.cashedOut) {
                        panel.markCashedOut();
                    }
    
                });
    
            }
    
        });
    
        /////////////////////////////////////
        // ROUND STATE
        /////////////////////////////////////
    
        this.socket.on("roundState",(data:any)=>{
    
            if(!data) return;
    
            this.roundId = Number(data.roundId ?? this.roundId);
    
            if(data.state === "waiting"){
    
                const durationSec =
                    Number(data.bettingTime ?? 5000) / 1000;
    
                this.prepareBettingPhase(durationSec > 0 ? durationSec : 5);
    
            }
    
            if(data.state === "running"){
    
                this.roundStartTime =
                    Number(data.serverStartTime ?? Date.now());
    
                this.lockBettingUI();
                this.startCrashGame();
            }
    
        });
    
        /////////////////////////////////////
        // CASHOUT
        /////////////////////////////////////
    
        this.socket.on("cashout",(data:any)=>{
    
            if(!data) return;
            if(data.playerId !== this.playerId) return;
    
            const panel = this.getPanelByPanelId(data.panelId);
            panel?.markCashedOut();
    
        });
    
        /////////////////////////////////////
        // CRASH
        /////////////////////////////////////
    
        this.socket.on("crash",(data:any)=>{
    
            if(!data) return;
    
            this.crashPoint = Number(data.value ?? 0);
    
            this.gameOver();
    
        });

        this.socket.on("pong",(data:any)=>{

            const t4 = Date.now();
        
            const latency = (t4 - data.t1) / 2;
        
            const offset =
                data.serverTime - (data.t1 + latency);
        
            this.serverTimeOffset = offset;
        
        });

        this.socket.on("betAccepted", (data:any) => {

        
                const panel = this.getPanelByPanelId(data.panelId);
                console.log(panel,"@@@@@@@@@@@@@@@")
                if (!panel) return;

        
                if(this.running){
                    panel.activateCashOut();    
                }else{
                    panel.confirmFromServer();
                }
                
                        
        });
    
    }

    private getPanelByPanelId(panelId: string): BetPanel | null {
        console.log(this.betOnePanel?.node.name, this.betTwoPanel?.node.name)
        if (panelId === this.betOnePanel?.node.name) return this.betOnePanel;
        if (panelId === this.betTwoPanel?.node.name) return this.betTwoPanel;
        return null;
    }

    /////////////////////////////////////
    // PLACE BET
    /////////////////////////////////////
    public placeBet(panel: BetPanel) {
        panel.rejectFromServer();

        if (!this.socket || !this.userBalanceDropdown) return;

        const selectedCurrencyData = this.userBalanceDropdown.getSelectedBalance();

        if (!selectedCurrencyData) {
            panel.rejectFromServer();
            console.warn("No currency selected or balance missing");
            return;
        }

        const selectedCurrencyId = selectedCurrencyData.id;
        const selectedCurrency = selectedCurrencyData.currency;

        let betAmount = Number(panel.getBetAmount());
        const autoCashout = Number(panel.getCrashValue());
        const balance = Number(selectedCurrencyData.amount);

        if (!Number.isFinite(betAmount) || betAmount <= 0) {
            panel.rejectFromServer();
            console.warn("Invalid bet amount");
            return;
        }

        if (balance <= 0) {
            panel.rejectFromServer();
            console.warn("Balance is zero");
            return;
        }

        if (betAmount > balance) {
            betAmount = balance;
            panel.setBetAmount(balance);
        }

        this.socket.sendRaw({
            type: "bet",
            playerId: this.playerId,
            panelId: panel.node.name,
            currencyId: selectedCurrencyId,
            currency: selectedCurrency,
            amount: betAmount,
            autoCashout
        });
    }

    /////////////////////////////////////
    // BETTING PHASE
    /////////////////////////////////////
    private prepareBettingPhase(duration: number) {
        this.running = false;
        this.multiplier = 1;
        this.time = 0;
        this.crashPoint = 0;
        this.bettingDurationSec = duration;

        if (this.multiplierLabel) {
            this.multiplierLabel.string = "";
        }

        if (this.rocket) {
            this.rocket.active = true;
            this.rocket.setPosition(this.rocketStartPos);
            this.rocket.angle = 0;
        }

        this.stopEffects();

        if (this.explosionNode) {
            this.explosionNode.active = false;
        }

        [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel?.resetPanel(false);
            panel?.setInputsEnabled(true);
        });

        if (this.loadingSpinner) {
            this.loadingSpinner.startWithDuration(
                duration,
                "Betting ends in",
                "Starting!"
            );
        }

        this.scheduleOnce(() => {
            this.loadingSpinner?.hide();
        }, duration);
    }

    private lockBettingUI() {
        [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel?.setInputsEnabled(false);
        });

        if (this.loadingSpinner) {
            this.loadingSpinner.node.active = false;
        }

        this.showBetAlert();
    }

    private showBetAlert() {
        const panels = [this.betOnePanel, this.betTwoPanel];
        const activeBets = panels.filter(p => p?.isConfirmed);

        if (this.betAlertNode && this.betAlertLabel) {
            this.betAlertNode.active = true;

            if (activeBets.length > 0) {
                this.betAlertLabel.string = activeBets
                    .map(p => `Bet: ${p!.getBetAmount()} at ${p!.getCrashValue()}x`)
                    .join('\n');
            } else {
                this.betAlertLabel.string = "No bet this round";
            }

            this.scheduleOnce(() => {
                if (this.betAlertNode) {
                    this.betAlertNode.active = false;
                }
            }, 1.5);
        }
    }

    /////////////////////////////////////
    // ROUND START
    /////////////////////////////////////
    private startCrashGame() {
        this.running = true;

        [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            if (panel?.isConfirmed && !panel.hasCashedOut) {
                panel.activateCashOut();
            }
        });

        this.startEffects();
    }

    /////////////////////////////////////
    // UPDATE LOOP
    /////////////////////////////////////
    update(dt: number) {
        if (!this.running) return;
        const serverNow = Date.now() + this.serverTimeOffset;
        const elapsed = Math.max(0, (serverNow - this.roundStartTime) / 1000);
        this.time = elapsed;
        this.multiplier = Math.exp(this.GROWTH_RATE * elapsed);

        if (this.multiplierLabel) {
            this.multiplierLabel.string = this.multiplier.toFixed(2) + "x";
        }

        let dx = 0;
        let dy = 0;

        if (this.time <= 2) {
            this.rocket.angle = -85 * (this.time / 2);
        } else if (this.time <= 3) {
            dx = 100 * dt;
        } else {
            const growthRate = 0.6;
            const expTime = this.time - 3;

            dx = 150 * dt;
            dy = Math.exp(growthRate * expTime) * 20 * dt;

            this.rocket.angle =
                Math.min(-23, Math.atan2(dy, dx) * (180 / Math.PI) - 90);
        }

        if (dx !== 0 || dy !== 0) {
            const newX = this.rocket.position.x + dx;
            const newY = this.rocket.position.y + dy;

            if (newX < this.gridWidth - 50 && newY < this.gridHeight - 150) {
                this.rocket.setPosition(newX, newY);
            }
        }
    }

    /////////////////////////////////////
    // GAME OVER
    /////////////////////////////////////
    private gameOver() {
        this.running = false;

        const crashValue = Number(this.crashPoint.toFixed(2));

        if (this.multiplierLabel) {
            this.multiplierLabel.string = "CRASHED at " + crashValue + "x";
        }

        this.crashList?.addCrashValue(crashValue);

        this.showExplosion();

        if (this.rocket) {
            this.rocket.active = false;
        }

        this.stopEffects();

        [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel?.resetPanel(false);
        });
    }

    /////////////////////////////////////
    // MANUAL CASHOUT
    /////////////////////////////////////
    private onCashOut(panel: BetPanel) {
        if (!this.running) return;

        this.socket?.sendRaw({
            type: "cashout",
            playerId: this.playerId,
            panelId: panel.node.name
        });
    }

    /////////////////////////////////////
    // EFFECTS
    /////////////////////////////////////
    private startEffects() {
        [this.fireNode, this.smokeNode].forEach(node => {
            const ps = node?.getComponent(ParticleSystem2D);
            if (node && ps) {
                node.active = true;
                ps.resetSystem();
            }
        });
    }

    private stopEffects() {
        [this.fireNode, this.smokeNode].forEach(node => {
            const ps = node?.getComponent(ParticleSystem2D);
            if (node && ps) {
                ps.stopSystem();
                node.active = false;
            }
        });
    }

    private showExplosion() {
        if (!this.explosionNode || !this.rocket) return;

        const parentTransform = this.explosionNode.parent?.getComponent(UITransform);

        if (parentTransform) {
            const localPos = parentTransform.convertToNodeSpaceAR(this.rocket.worldPosition);
            this.explosionNode.setPosition(localPos);
        } else {
            this.explosionNode.setPosition(this.rocket.position);
        }

        const ps = this.explosionNode.getComponentInChildren(ParticleSystem2D);

        if (!ps) return;

        this.explosionNode.active = true;
        ps.stopSystem();
        ps.resetSystem();

        const lifetime = ps.duration ?? 1;

        this.scheduleOnce(() => {
            if (this.explosionNode) {
                this.explosionNode.active = false;
            }
        }, lifetime);
    }
}