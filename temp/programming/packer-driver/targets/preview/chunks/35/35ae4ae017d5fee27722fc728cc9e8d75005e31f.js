System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Button, Label, EditBox, Color, Sprite, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _crd, ccclass, property, BetPanel;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      Button = _cc.Button;
      Label = _cc.Label;
      EditBox = _cc.EditBox;
      Color = _cc.Color;
      Sprite = _cc.Sprite;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "c18316xaBdNyqAL04vkZYge", "BetPanel", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Button', 'Label', 'EditBox', 'Color', 'Sprite']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("BetPanel", BetPanel = (_dec = ccclass('BetPanel'), _dec2 = property(Button), _dec3 = property(Label), _dec4 = property(EditBox), _dec5 = property(EditBox), _dec6 = property(Sprite), _dec7 = property(Button), _dec8 = property(Button), _dec9 = property(Button), _dec10 = property(Button), _dec(_class = (_class2 = class BetPanel extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "mainButton", _descriptor, this);

          _initializerDefineProperty(this, "mainButtonLabel", _descriptor2, this);

          _initializerDefineProperty(this, "betAmountEdit", _descriptor3, this);

          _initializerDefineProperty(this, "crashValueEdit", _descriptor4, this);

          _initializerDefineProperty(this, "buttonSprite", _descriptor5, this);

          _initializerDefineProperty(this, "halfButton", _descriptor6, this);

          _initializerDefineProperty(this, "doubleButton", _descriptor7, this);

          _initializerDefineProperty(this, "minusButton", _descriptor8, this);

          _initializerDefineProperty(this, "plusButton", _descriptor9, this);

          this.isConfirmed = false;
          this.hasCashedOut = false;
          this.isCashOutMode = false;
          this.isWaitingServer = false;
          this.normalColor = new Color(200, 200, 200);
          this.greenColor = new Color(50, 200, 100);
          this.redColor = new Color(220, 80, 80);
          this.yellowColor = new Color(230, 180, 40);
        }

        start() {
          var _this$halfButton, _this$doubleButton, _this$minusButton, _this$plusButton, _this$mainButton;

          this.resetPanel();
          (_this$halfButton = this.halfButton) == null || _this$halfButton.node.on(Button.EventType.CLICK, this.onHalf, this);
          (_this$doubleButton = this.doubleButton) == null || _this$doubleButton.node.on(Button.EventType.CLICK, this.onDouble, this);
          (_this$minusButton = this.minusButton) == null || _this$minusButton.node.on(Button.EventType.CLICK, this.onMinus, this);
          (_this$plusButton = this.plusButton) == null || _this$plusButton.node.on(Button.EventType.CLICK, this.onPlus, this);
          (_this$mainButton = this.mainButton) == null || _this$mainButton.node.on(Button.EventType.CLICK, this.onMainButtonClicked, this);
        }

        onMainButtonClicked() {
          console.log(this.isConfirmed, "this.isConfirmed");
          if (this.isWaitingServer) return;

          if (!this.isConfirmed) {
            this.sendBetToServer();
          } else if (this.isConfirmed && !this.isCashOutMode) {
            this.cancelBet();
          } else if (this.isCashOutMode && !this.hasCashedOut) {
            this.node.emit("cashOut", this);
          }
        } // =============================
        // SEND BET TO SERVER
        // =============================


        sendBetToServer() {
          var amount = this.getBetAmount();
          var crash = this.getCrashValue();

          if (amount <= 0 || crash <= 1) {
            console.log("Bet Amount should be Integer");
          }

          this.isWaitingServer = true;
          this.mainButtonLabel.string = "Waiting...";
          this.setButtonColor(this.yellowColor);
          this.setInputsEnabled(false); // 🔥 Emit to RocketCrashGame

          this.node.emit("placeBet", this);
        } // =============================
        // SERVER CONFIRMED
        // =============================


        confirmFromServer() {
          this.isConfirmed = true;
          this.isWaitingServer = false;
          this.hasCashedOut = false;
          this.isCashOutMode = false;
          this.mainButtonLabel.string = "Cancel";
          this.setButtonColor(this.redColor);
          this.setInputsEnabled(true);
        }

        rejectFromServer() {
          this.resetPanel(true);
        } // =============================
        // CANCEL
        // =============================


        cancelBet() {
          this.isConfirmed = false;
          this.isCashOutMode = false;
          this.hasCashedOut = false;
          this.mainButtonLabel.string = "Bet";
          this.setButtonColor(this.normalColor);
          this.setInputsEnabled(true);
        } // =============================
        // CASHOUT MODE
        // =============================


        activateCashOut() {
          if (!this.isConfirmed || this.hasCashedOut) return;
          this.isCashOutMode = true;
          this.mainButtonLabel.string = "Cash Out";
          this.setButtonColor(this.greenColor);
          if (this.mainButton) this.mainButton.interactable = true;
        }

        setCashOutResult(winAmount) {
          this.hasCashedOut = true;
          this.mainButtonLabel.string = "Won " + winAmount.toFixed(2);
          this.setButtonColor(this.greenColor);
          if (this.mainButton) this.mainButton.interactable = false;
          this.setInputsEnabled(false);
        } // =============================
        // RESET
        // =============================


        resetPanel(enableInputs) {
          if (enableInputs === void 0) {
            enableInputs = false;
          }

          this.isConfirmed = false;
          this.isCashOutMode = false;
          this.hasCashedOut = false;
          this.isWaitingServer = false;
          if (this.mainButtonLabel) this.mainButtonLabel.string = "Bet";
          this.setButtonColor(this.normalColor);
          if (this.mainButton) this.mainButton.interactable = enableInputs;
          this.setInputsEnabled(enableInputs);
        }

        setInputsEnabled(enabled) {
          if (this.betAmountEdit) this.betAmountEdit.enabled = enabled;
          if (this.crashValueEdit) this.crashValueEdit.enabled = enabled;
          if (this.halfButton) this.halfButton.interactable = enabled;
          if (this.doubleButton) this.doubleButton.interactable = enabled;
          if (this.minusButton) this.minusButton.interactable = enabled;
          if (this.plusButton) this.plusButton.interactable = enabled;
          if (this.mainButton) this.mainButton.interactable = enabled;
        }

        setButtonColor(color) {
          if (this.buttonSprite) this.buttonSprite.color = color;
        } // =============================
        // QUICK BUTTONS
        // =============================


        onHalf() {
          this.setBetAmount(this.getBetAmount() / 2);
        }

        onDouble() {
          this.setBetAmount(this.getBetAmount() * 2);
        }

        onMinus() {
          var step = this.getCrashValue() >= 2 ? 1 : 0.1;
          this.setCrashValue(this.getCrashValue() - step);
        }

        onPlus() {
          var step = this.getCrashValue() >= 2 ? 1 : 0.1;
          this.setCrashValue(this.getCrashValue() + step);
        } // =============================
        // GETTERS / SETTERS
        // =============================


        getBetAmount() {
          var _this$betAmountEdit;

          return parseFloat(((_this$betAmountEdit = this.betAmountEdit) == null ? void 0 : _this$betAmountEdit.string) || "0");
        }

        setBetAmount(amount) {
          if (amount < 1) amount = 1;
          this.betAmountEdit.string = Math.floor(amount).toString();
        }

        getCrashValue() {
          var _this$crashValueEdit;

          return parseFloat(((_this$crashValueEdit = this.crashValueEdit) == null ? void 0 : _this$crashValueEdit.string) || "100");
        }

        setCrashValue(value) {
          if (value < 1) value = 1;
          if (value > 100) value = 100;
          this.crashValueEdit.string = value.toFixed(2);
        }

        markCashedOut() {
          this.hasCashedOut = true;
          this.setInputsEnabled(false);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "mainButton", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "mainButtonLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "betAmountEdit", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "crashValueEdit", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "buttonSprite", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "halfButton", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "doubleButton", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "minusButton", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "plusButton", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=35ae4ae017d5fee27722fc728cc9e8d75005e31f.js.map