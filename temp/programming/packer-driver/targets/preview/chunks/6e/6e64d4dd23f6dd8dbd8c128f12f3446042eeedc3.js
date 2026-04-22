System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, SocketManager, _crd;

  _export("SocketManager", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "55674Fq7ChOvbFNRd1+hrDY", "SocketManager", undefined);

      _export("SocketManager", SocketManager = class SocketManager {
        constructor() {
          this.ws = null;
          this.url = "";
          this.reconnectDelay = 3000;
          this.heartbeatInterval = null;
          this.handlers = new Map();
        }

        static getInstance() {
          if (!this.instance) {
            this.instance = new SocketManager();
          }

          return this.instance;
        }

        connect(url) {
          this.url = url;

          try {
            this.ws = new WebSocket(url);
          } catch (err) {
            console.error("❌ Invalid WebSocket URL:", url, err);
            return;
          }

          this.ws.onopen = () => {
            console.log("✅ WebSocket Connected:", url);
            this.dispatch("open", {}); // ← ADD THIS LINE
            // this.startHeartbeat();
          };

          this.ws.onmessage = event => {
            try {
              var _data = JSON.parse(event.data); // Prefer 'event' field, fallback to 'type'


              if (_data.event) this.dispatch(_data.event, _data.data);else if (_data.type) this.dispatch(_data.type, _data);else console.warn("⚠️ Unknown WS message format:", _data);
            } catch (err) {
              console.error("❌ Failed to parse WS message:", event.data, err);
            }
          };

          this.ws.onerror = error => {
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
        } // ---------------- Send Messages ----------------


        sendRaw(data) {
          if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
          } else {
            console.warn("⚠️ WebSocket not open. Cannot send:", data);
          }
        } // Optional: Socket.io style emit


        emit(event, data) {
          this.sendRaw({
            event,
            data
          });
        } // ---------------- Event System ----------------


        on(type, callback) {
          if (!this.handlers.has(type)) this.handlers.set(type, []);
          this.handlers.get(type).push(callback);
        }

        dispatch(type, data) {
          var list = this.handlers.get(type);
          if (!list) return;

          for (var cb of list) cb(data);
        } // // ---------------- Heartbeat ----------------
        // private startHeartbeat() {
        //     this.heartbeatInterval = setInterval(() => {
        //         this.sendRaw({ type: "ping" });
        //     }, 5000);
        // }


        stopHeartbeat() {
          if (this.heartbeatInterval) {
            clearInterval(this.heartbeatInterval);
            this.heartbeatInterval = null;
          }
        } // ---------------- Disconnect ----------------


        disconnect() {
          this.stopHeartbeat();
          if (this.ws) this.ws.close();
          this.ws = null;
        }

      });

      SocketManager.instance = void 0;

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=6e64d4dd23f6dd8dbd8c128f12f3446042eeedc3.js.map