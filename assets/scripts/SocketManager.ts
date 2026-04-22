type MessageHandler = (data: any) => void;

export class SocketManager {
    private static instance: SocketManager;
    private ws: WebSocket | null = null;
    private url: string = "";
    private reconnectDelay = 3000;
    private heartbeatInterval: any = null;

    private handlers: Map<string, MessageHandler[]> = new Map();

    private constructor() {}

    public static getInstance(): SocketManager {
        if (!this.instance) {
            this.instance = new SocketManager();
        }
        return this.instance;
    }

    connect(url: string) {
        this.url = url;
        try {
            this.ws = new WebSocket(url);
        } catch (err) {
            console.error("❌ Invalid WebSocket URL:", url, err);
            return;
        }

        this.ws.onopen = () => {
            console.log("✅ WebSocket Connected:", url);
        
            this.dispatch("open", {});   // ← ADD THIS LINE
        
            // this.startHeartbeat();
        };

        this.ws.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                // Prefer 'event' field, fallback to 'type'
                if (data.event) this.dispatch(data.event, data.data);
                else if (data.type) this.dispatch(data.type, data);
                else console.warn("⚠️ Unknown WS message format:", data);
            } catch (err) {
                console.error("❌ Failed to parse WS message:", event.data, err);
            }
        };

        this.ws.onerror = (error) => {
            console.error("❌ WebSocket Error:", error);
        };

        this.ws.onclose = () => {
            console.warn("🔄 WebSocket disconnected. Reconnecting in", this.reconnectDelay, "ms...");
            this.stopHeartbeat();
        
            setTimeout(() => {
                this.connect(this.url);
                this.dispatch("reconnect", {});
            }, this.reconnectDelay);
        };
    }

    // ---------------- Send Messages ----------------
    sendRaw(data: any) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
        } else {
            console.warn("⚠️ WebSocket not open. Cannot send:", data);
        }
    }

    // Optional: Socket.io style emit
    emit(event: string, data?: any) {
        this.sendRaw({ event, data });
    }

    // ---------------- Event System ----------------
    on(type: string, callback: MessageHandler) {
        if (!this.handlers.has(type)) this.handlers.set(type, []);
        this.handlers.get(type)!.push(callback);
    }

    private dispatch(type: string, data: any) {
        const list = this.handlers.get(type);
        if (!list) return;

        for (const cb of list) cb(data);
    }

    // // ---------------- Heartbeat ----------------
    // private startHeartbeat() {
    //     this.heartbeatInterval = setInterval(() => {
    //         this.sendRaw({ type: "ping" });
    //     }, 5000);
    // }

    private stopHeartbeat() {
        if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
            this.heartbeatInterval = null;
        }
    }

    // ---------------- Disconnect ----------------
    disconnect() {
        this.stopHeartbeat();
        if (this.ws) this.ws.close();
        this.ws = null;
    }
}