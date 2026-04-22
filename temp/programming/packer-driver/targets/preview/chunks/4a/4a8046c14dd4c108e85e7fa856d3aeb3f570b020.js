System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Label, Vec3, ParticleSystem2D, UITransform, RocketLoadingSpinner, SocketManager, BetPanel, CrashList, UserBalance, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _crd, ccclass, property, RocketCrashGame;

  function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }

  function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfRocketLoadingSpinner(extras) {
    _reporterNs.report("RocketLoadingSpinner", "./RocketLoadingSpinner", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSocketManager(extras) {
    _reporterNs.report("SocketManager", "./SocketManager", _context.meta, extras);
  }

  function _reportPossibleCrUseOfBetPanel(extras) {
    _reporterNs.report("BetPanel", "./BetPanel", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCrashList(extras) {
    _reporterNs.report("CrashList", "./CrashList", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUserBalance(extras) {
    _reporterNs.report("UserBalance", "./UserBalance", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Node = _cc.Node;
      Label = _cc.Label;
      Vec3 = _cc.Vec3;
      ParticleSystem2D = _cc.ParticleSystem2D;
      UITransform = _cc.UITransform;
    }, function (_unresolved_2) {
      RocketLoadingSpinner = _unresolved_2.RocketLoadingSpinner;
    }, function (_unresolved_3) {
      SocketManager = _unresolved_3.SocketManager;
    }, function (_unresolved_4) {
      BetPanel = _unresolved_4.BetPanel;
    }, function (_unresolved_5) {
      CrashList = _unresolved_5.CrashList;
    }, function (_unresolved_6) {
      UserBalance = _unresolved_6.UserBalance;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "37e646zdtRB8qy0mJkBaZ38", "RocketCrashGame", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Label', 'Vec3', 'ParticleSystem2D', 'UITransform']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("RocketCrashGame", RocketCrashGame = (_dec = ccclass('RocketCrashGame'), _dec2 = property(_crd && RocketLoadingSpinner === void 0 ? (_reportPossibleCrUseOfRocketLoadingSpinner({
        error: Error()
      }), RocketLoadingSpinner) : RocketLoadingSpinner), _dec3 = property(_crd && BetPanel === void 0 ? (_reportPossibleCrUseOfBetPanel({
        error: Error()
      }), BetPanel) : BetPanel), _dec4 = property(_crd && BetPanel === void 0 ? (_reportPossibleCrUseOfBetPanel({
        error: Error()
      }), BetPanel) : BetPanel), _dec5 = property(Node), _dec6 = property(Node), _dec7 = property(Label), _dec8 = property(Label), _dec9 = property(Node), _dec10 = property(Node), _dec11 = property(Node), _dec12 = property(Node), _dec13 = property(Node), _dec14 = property(_crd && UserBalance === void 0 ? (_reportPossibleCrUseOfUserBalance({
        error: Error()
      }), UserBalance) : UserBalance), _dec(_class = (_class2 = class RocketCrashGame extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "loadingSpinner", _descriptor, this);

          _initializerDefineProperty(this, "betOnePanel", _descriptor2, this);

          _initializerDefineProperty(this, "betTwoPanel", _descriptor3, this);

          _initializerDefineProperty(this, "betAlertNode", _descriptor4, this);

          _initializerDefineProperty(this, "gridNode", _descriptor5, this);

          _initializerDefineProperty(this, "betAlertLabel", _descriptor6, this);

          _initializerDefineProperty(this, "multiplierLabel", _descriptor7, this);

          _initializerDefineProperty(this, "rocket", _descriptor8, this);

          _initializerDefineProperty(this, "fireNode", _descriptor9, this);

          _initializerDefineProperty(this, "smokeNode", _descriptor10, this);

          _initializerDefineProperty(this, "explosionNode", _descriptor11, this);

          _initializerDefineProperty(this, "crashListNode", _descriptor12, this);

          _initializerDefineProperty(this, "userBalanceDropdown", _descriptor13, this);

          _initializerDefineProperty(this, "wsUrl", _descriptor14, this);

          _initializerDefineProperty(this, "playerId", _descriptor15, this);

          this.crashList = null;
          this.multiplier = 1;
          this.crashPoint = 0;
          this.running = false;
          this.rocketStartPos = new Vec3();
          this.time = 0;
          this.gridWidth = 0;
          this.gridHeight = 0;
          this.socket = null;
          this.GROWTH_RATE = 0.15;
          this.serverTimeOffset = 0;
          this.roundStartTime = 0;
          this.roundId = 0;
          this.bettingDurationSec = 5;
        }

        fakeLogin(username) {
          var _this = this;

          return _asyncToGenerator(function* () {
            var _this$userBalanceDrop;

            var res = yield fetch("http://192.168.189.184:3000/fake-login", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                username
              })
            });
            var data = yield res.json();
            _this.playerId = data.playerId;
            console.log(_this.playerId, "playerId");
            (_this$userBalanceDrop = _this.userBalanceDropdown) == null || _this$userBalanceDrop.setBalances(data.wallets);

            _this.initSocket();
          })();
        }

        start() {
          var _this$crashListNode$g, _this$crashListNode, _this$gridNode;

          this.crashList = (_this$crashListNode$g = (_this$crashListNode = this.crashListNode) == null ? void 0 : _this$crashListNode.getComponent(_crd && CrashList === void 0 ? (_reportPossibleCrUseOfCrashList({
            error: Error()
          }), CrashList) : CrashList)) != null ? _this$crashListNode$g : null;
          var gridUI = (_this$gridNode = this.gridNode) == null ? void 0 : _this$gridNode.getComponent(UITransform);

          if (gridUI) {
            this.gridWidth = gridUI.width;
            this.gridHeight = gridUI.height;
          }

          if (this.rocket) {
            this.rocketStartPos = this.rocket.position.clone();
          }

          [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel == null || panel.node.on("cashOut", this.onCashOut, this);
            panel == null || panel.node.on("placeBet", this.placeBet, this);
          });
          this.fakeLogin("player_123");
        }

        onDestroy() {
          [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel == null || panel.node.off("cashOut", this.onCashOut, this);
            panel == null || panel.node.off("placeBet", this.placeBet, this);
          });
        }

        startClockSync() {
          setInterval(() => {
            var _this$socket;

            var t1 = Date.now();
            (_this$socket = this.socket) == null || _this$socket.sendRaw({
              type: "ping",
              t1
            });
          }, 5000);
        } /////////////////////////////////////
        // SOCKET
        /////////////////////////////////////


        initSocket() {
          this.socket = (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).getInstance();
          this.socket.connect(this.wsUrl); /////////////////////////////////////
          // WHEN SOCKET CONNECTS
          /////////////////////////////////////

          this.socket.on("open", () => {
            var _this$socket2;

            console.log("WS connected"); // register player (for reconnect sync)

            (_this$socket2 = this.socket) == null || _this$socket2.sendRaw({
              type: "hello",
              playerId: this.playerId
            }); // start latency sync

            this.startClockSync();
          }); /////////////////////////////////////
          // RECONNECT HANDLING
          /////////////////////////////////////

          this.socket.on("reconnect", () => {
            var _this$socket3;

            console.log("WS reconnected");
            (_this$socket3 = this.socket) == null || _this$socket3.sendRaw({
              type: "hello",
              playerId: this.playerId
            });
          }); /////////////////////////////////////
          // SYNC STATE
          /////////////////////////////////////

          this.socket.on("syncState", data => {
            var _data$serverTime, _data$roundId, _data$roundStartTime, _data$crashPoint;

            if (!data) return;
            var clientReceiveTime = Date.now();
            this.serverTimeOffset = ((_data$serverTime = data.serverTime) != null ? _data$serverTime : clientReceiveTime) - clientReceiveTime;
            console.log(this.serverTimeOffset, data, data.serverTime, clientReceiveTime);
            this.roundId = Number((_data$roundId = data.roundId) != null ? _data$roundId : 0);
            this.roundStartTime = Number((_data$roundStartTime = data.roundStartTime) != null ? _data$roundStartTime : 0);
            this.crashPoint = Number((_data$crashPoint = data.crashPoint) != null ? _data$crashPoint : 0);
            console.log(data, "??????????????????");

            if (Array.isArray(data.balances)) {
              var _this$userBalanceDrop2;

              (_this$userBalanceDrop2 = this.userBalanceDropdown) == null || _this$userBalanceDrop2.setBalances(data.balances);
            }

            if (data.roundState === "waiting") {
              var _data$bettingTime;

              var durationSec = Number((_data$bettingTime = data.bettingTime) != null ? _data$bettingTime : 5000) / 1000;
              this.prepareBettingPhase(durationSec > 0 ? durationSec : 5);
            }

            if (data.roundState === "running") {
              var serverNow = Date.now() + this.serverTimeOffset;
              var elapsed = Math.max(0, (serverNow - this.roundStartTime) / 1000);
              this.time = elapsed;
              this.lockBettingUI();
              this.startCrashGame();
            } /////////////////////////////////////
            // RESTORE PLAYER BETS
            /////////////////////////////////////


            if (Array.isArray(data.bets)) {
              data.bets.forEach(bet => {
                var panel = this.getPanelByPanelId(bet.panelId);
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
          }); /////////////////////////////////////
          // ROUND STATE
          /////////////////////////////////////

          this.socket.on("roundState", data => {
            var _data$roundId2;

            if (!data) return;
            this.roundId = Number((_data$roundId2 = data.roundId) != null ? _data$roundId2 : this.roundId);

            if (data.state === "waiting") {
              var _data$bettingTime2;

              var durationSec = Number((_data$bettingTime2 = data.bettingTime) != null ? _data$bettingTime2 : 5000) / 1000;
              this.prepareBettingPhase(durationSec > 0 ? durationSec : 5);
            }

            if (data.state === "running") {
              var _data$serverStartTime;

              this.roundStartTime = Number((_data$serverStartTime = data.serverStartTime) != null ? _data$serverStartTime : Date.now());
              this.lockBettingUI();
              this.startCrashGame();
            }
          }); /////////////////////////////////////
          // CASHOUT
          /////////////////////////////////////

          this.socket.on("cashout", data => {
            if (!data) return;
            if (data.playerId !== this.playerId) return;
            var panel = this.getPanelByPanelId(data.panelId);
            panel == null || panel.markCashedOut();
          }); /////////////////////////////////////
          // CRASH
          /////////////////////////////////////

          this.socket.on("crash", data => {
            var _data$value;

            if (!data) return;
            this.crashPoint = Number((_data$value = data.value) != null ? _data$value : 0);
            this.gameOver();
          });
          this.socket.on("pong", data => {
            var t4 = Date.now();
            var latency = (t4 - data.t1) / 2;
            var offset = data.serverTime - (data.t1 + latency);
            this.serverTimeOffset = offset;
          });
          this.socket.on("betAccepted", data => {
            var panel = this.getPanelByPanelId(data.panelId);
            console.log(panel, "@@@@@@@@@@@@@@@");
            if (!panel) return;

            if (this.running) {
              panel.activateCashOut();
            } else {
              panel.confirmFromServer();
            }
          });
        }

        getPanelByPanelId(panelId) {
          var _this$betOnePanel, _this$betTwoPanel, _this$betOnePanel2, _this$betTwoPanel2;

          console.log((_this$betOnePanel = this.betOnePanel) == null ? void 0 : _this$betOnePanel.node.name, (_this$betTwoPanel = this.betTwoPanel) == null ? void 0 : _this$betTwoPanel.node.name);
          if (panelId === ((_this$betOnePanel2 = this.betOnePanel) == null ? void 0 : _this$betOnePanel2.node.name)) return this.betOnePanel;
          if (panelId === ((_this$betTwoPanel2 = this.betTwoPanel) == null ? void 0 : _this$betTwoPanel2.node.name)) return this.betTwoPanel;
          return null;
        } /////////////////////////////////////
        // PLACE BET
        /////////////////////////////////////


        placeBet(panel) {
          panel.rejectFromServer();
          if (!this.socket || !this.userBalanceDropdown) return;
          var selectedCurrencyData = this.userBalanceDropdown.getSelectedBalance();

          if (!selectedCurrencyData) {
            panel.rejectFromServer();
            console.warn("No currency selected or balance missing");
            return;
          }

          var selectedCurrencyId = selectedCurrencyData.id;
          var selectedCurrency = selectedCurrencyData.currency;
          var betAmount = Number(panel.getBetAmount());
          var autoCashout = Number(panel.getCrashValue());
          var balance = Number(selectedCurrencyData.amount);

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
        } /////////////////////////////////////
        // BETTING PHASE
        /////////////////////////////////////


        prepareBettingPhase(duration) {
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
            panel == null || panel.resetPanel(false);
            panel == null || panel.setInputsEnabled(true);
          });

          if (this.loadingSpinner) {
            this.loadingSpinner.startWithDuration(duration, "Betting ends in", "Starting!");
          }

          this.scheduleOnce(() => {
            var _this$loadingSpinner;

            (_this$loadingSpinner = this.loadingSpinner) == null || _this$loadingSpinner.hide();
          }, duration);
        }

        lockBettingUI() {
          [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel == null || panel.setInputsEnabled(false);
          });

          if (this.loadingSpinner) {
            this.loadingSpinner.node.active = false;
          }

          this.showBetAlert();
        }

        showBetAlert() {
          var panels = [this.betOnePanel, this.betTwoPanel];
          var activeBets = panels.filter(p => p == null ? void 0 : p.isConfirmed);

          if (this.betAlertNode && this.betAlertLabel) {
            this.betAlertNode.active = true;

            if (activeBets.length > 0) {
              this.betAlertLabel.string = activeBets.map(p => "Bet: " + p.getBetAmount() + " at " + p.getCrashValue() + "x").join('\n');
            } else {
              this.betAlertLabel.string = "No bet this round";
            }

            this.scheduleOnce(() => {
              if (this.betAlertNode) {
                this.betAlertNode.active = false;
              }
            }, 1.5);
          }
        } /////////////////////////////////////
        // ROUND START
        /////////////////////////////////////


        startCrashGame() {
          this.running = true;
          [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            if (panel != null && panel.isConfirmed && !panel.hasCashedOut) {
              panel.activateCashOut();
            }
          });
          this.startEffects();
        } /////////////////////////////////////
        // UPDATE LOOP
        /////////////////////////////////////


        update(dt) {
          if (!this.running) return;
          var serverNow = Date.now() + this.serverTimeOffset;
          var elapsed = Math.max(0, (serverNow - this.roundStartTime) / 1000);
          this.time = elapsed;
          this.multiplier = Math.exp(this.GROWTH_RATE * elapsed);

          if (this.multiplierLabel) {
            this.multiplierLabel.string = this.multiplier.toFixed(2) + "x";
          }

          var dx = 0;
          var dy = 0;

          if (this.time <= 2) {
            this.rocket.angle = -85 * (this.time / 2);
          } else if (this.time <= 3) {
            dx = 100 * dt;
          } else {
            var growthRate = 0.6;
            var expTime = this.time - 3;
            dx = 150 * dt;
            dy = Math.exp(growthRate * expTime) * 20 * dt;
            this.rocket.angle = Math.min(-23, Math.atan2(dy, dx) * (180 / Math.PI) - 90);
          }

          if (dx !== 0 || dy !== 0) {
            var newX = this.rocket.position.x + dx;
            var newY = this.rocket.position.y + dy;

            if (newX < this.gridWidth - 50 && newY < this.gridHeight - 150) {
              this.rocket.setPosition(newX, newY);
            }
          }
        } /////////////////////////////////////
        // GAME OVER
        /////////////////////////////////////


        gameOver() {
          var _this$crashList;

          this.running = false;
          var crashValue = Number(this.crashPoint.toFixed(2));

          if (this.multiplierLabel) {
            this.multiplierLabel.string = "CRASHED at " + crashValue + "x";
          }

          (_this$crashList = this.crashList) == null || _this$crashList.addCrashValue(crashValue);
          this.showExplosion();

          if (this.rocket) {
            this.rocket.active = false;
          }

          this.stopEffects();
          [this.betOnePanel, this.betTwoPanel].forEach(panel => {
            panel == null || panel.resetPanel(false);
          });
        } /////////////////////////////////////
        // MANUAL CASHOUT
        /////////////////////////////////////


        onCashOut(panel) {
          var _this$socket4;

          if (!this.running) return;
          (_this$socket4 = this.socket) == null || _this$socket4.sendRaw({
            type: "cashout",
            playerId: this.playerId,
            panelId: panel.node.name
          });
        } /////////////////////////////////////
        // EFFECTS
        /////////////////////////////////////


        startEffects() {
          [this.fireNode, this.smokeNode].forEach(node => {
            var ps = node == null ? void 0 : node.getComponent(ParticleSystem2D);

            if (node && ps) {
              node.active = true;
              ps.resetSystem();
            }
          });
        }

        stopEffects() {
          [this.fireNode, this.smokeNode].forEach(node => {
            var ps = node == null ? void 0 : node.getComponent(ParticleSystem2D);

            if (node && ps) {
              ps.stopSystem();
              node.active = false;
            }
          });
        }

        showExplosion() {
          var _this$explosionNode$p, _ps$duration;

          if (!this.explosionNode || !this.rocket) return;
          var parentTransform = (_this$explosionNode$p = this.explosionNode.parent) == null ? void 0 : _this$explosionNode$p.getComponent(UITransform);

          if (parentTransform) {
            var localPos = parentTransform.convertToNodeSpaceAR(this.rocket.worldPosition);
            this.explosionNode.setPosition(localPos);
          } else {
            this.explosionNode.setPosition(this.rocket.position);
          }

          var ps = this.explosionNode.getComponentInChildren(ParticleSystem2D);
          if (!ps) return;
          this.explosionNode.active = true;
          ps.stopSystem();
          ps.resetSystem();
          var lifetime = (_ps$duration = ps.duration) != null ? _ps$duration : 1;
          this.scheduleOnce(() => {
            if (this.explosionNode) {
              this.explosionNode.active = false;
            }
          }, lifetime);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "loadingSpinner", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "betOnePanel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "betTwoPanel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "betAlertNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "gridNode", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "betAlertLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "multiplierLabel", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "rocket", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "fireNode", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "smokeNode", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "explosionNode", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "crashListNode", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "userBalanceDropdown", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "wsUrl", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "ws://192.168.189.184:8080";
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "playerId", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "player_123";
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=4a8046c14dd4c108e85e7fa856d3aeb3f570b020.js.map