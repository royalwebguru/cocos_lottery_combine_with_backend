System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Label, Vec3, Button, EditBox, ParticleSystem2D, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _crd, ccclass, property, RocketCrashGame_js;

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
      Node = _cc.Node;
      Label = _cc.Label;
      Vec3 = _cc.Vec3;
      Button = _cc.Button;
      EditBox = _cc.EditBox;
      ParticleSystem2D = _cc.ParticleSystem2D;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "37e646zdtRB8qy0mJkBaZ38", "RocketCrashGame.js", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Label', 'Vec3', 'Button', 'EditBox', 'ParticleSystem2D']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("RocketCrashGame_js", RocketCrashGame_js = (_dec = ccclass('RocketCrashGame_js'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property(Node), _dec5 = property(Node), _dec6 = property(Label), _dec7 = property(Button), _dec8 = property(Button), _dec9 = property(EditBox), _dec10 = property(EditBox), _dec(_class = (_class2 = class RocketCrashGame_js extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "rocket", _descriptor, this);

          _initializerDefineProperty(this, "fireNode", _descriptor2, this);

          // 🔥 child of rocket
          _initializerDefineProperty(this, "smokeNode", _descriptor3, this);

          // 💨 child of rocket
          _initializerDefineProperty(this, "explosionNode", _descriptor4, this);

          // 💥 separate node (not child)
          _initializerDefineProperty(this, "multiplierLabel", _descriptor5, this);

          // @property(Label)
          // crashLabel: Label | null = null;
          _initializerDefineProperty(this, "startButton", _descriptor6, this);

          _initializerDefineProperty(this, "cashoutButton", _descriptor7, this);

          _initializerDefineProperty(this, "betOneInput", _descriptor8, this);

          _initializerDefineProperty(this, "betTwoInput", _descriptor9, this);

          this.rocketStartPosition = new Vec3();
          this.multiplier = 1.0;
          this.crashPoint = 0;
          this.time = 0;
          this.isRunning = false;
          this.hasCashedOut = false;
          this.betAmount = 10;
          this.betOne = 0;
          this.betTwo = 0;
        }

        start() {
          var _this$startButton, _this$cashoutButton;

          if (!this.rocket) return;
          this.rocketStartPosition = this.rocket.position.clone();
          (_this$startButton = this.startButton) == null || _this$startButton.node.on('click', this.startGame, this);
          (_this$cashoutButton = this.cashoutButton) == null || _this$cashoutButton.node.on('click', this.cashOut, this);
          this.resetGame();
        }

        resetGame() {
          this.multiplier = 1.0;
          this.time = 0;
          this.isRunning = false;
          this.hasCashedOut = false;
          this.multiplierLabel && (this.multiplierLabel.string = "");
          this.rocket && this.rocket.setPosition(this.rocketStartPosition);
          this.rocket && (this.rocket.active = true); // Stop engine effects

          this.stopEngineEffects(); // Hide explosion

          if (this.explosionNode) {
            var _this$explosionNode$g;

            this.explosionNode.active = false;
            (_this$explosionNode$g = this.explosionNode.getComponent(ParticleSystem2D)) == null || _this$explosionNode$g.stopSystem();
          }
        }

        startGame() {
          this.resetGame();

          if (this.betOneInput && this.betTwoInput) {
            this.betOne = Number(this.betOneInput.string);
            this.betTwo = Number(this.betTwoInput.string);
            if (isNaN(this.betOne) || this.betOne <= 0) return;
            if (isNaN(this.betTwo) || this.betTwo <= 0) return;
          } // this.crashPoint = 1.5 + Math.random() * 8.5;


          this.crashPoint = 2.7; // Start engine effects

          this.startEngineEffects();
          this.isRunning = true;
        }

        startEngineEffects() {
          if (this.fireNode) {
            var _this$fireNode$getCom;

            this.fireNode.active = true;
            (_this$fireNode$getCom = this.fireNode.getComponent(ParticleSystem2D)) == null || _this$fireNode$getCom.resetSystem();
          }

          if (this.smokeNode) {
            var _this$smokeNode$getCo;

            this.smokeNode.active = true;
            (_this$smokeNode$getCo = this.smokeNode.getComponent(ParticleSystem2D)) == null || _this$smokeNode$getCo.resetSystem();
          }
        }

        stopEngineEffects() {
          if (this.fireNode) {
            var _this$fireNode$getCom2;

            (_this$fireNode$getCom2 = this.fireNode.getComponent(ParticleSystem2D)) == null || _this$fireNode$getCom2.stopSystem();
            this.fireNode.active = false;
          }

          if (this.smokeNode) {
            var _this$smokeNode$getCo2;

            (_this$smokeNode$getCo2 = this.smokeNode.getComponent(ParticleSystem2D)) == null || _this$smokeNode$getCo2.stopSystem();
            this.smokeNode.active = false;
          }
        }

        cashOut() {
          if (!this.isRunning || this.hasCashedOut) return;
          this.hasCashedOut = true;
          var winAmount = this.betAmount * this.multiplier;
          console.log("You cashed out:", winAmount.toFixed(2));
        }

        update(dt) {
          if (!this.isRunning || !this.rocket) return;
          this.time += dt;
          var initialAngle = 0;
          var middleTargetAngle = -60;
          var finalTargetAngle = -45;

          if (this.time <= 1) {
            var t = this.time / 1;
            this.rocket.angle = initialAngle + (middleTargetAngle - initialAngle) * t;
            return;
          } else if (this.time <= 2) {
            var _t = (this.time - 1) / 1;

            this.rocket.angle = middleTargetAngle + (finalTargetAngle - middleTargetAngle) * _t;
            return;
          } else {
            this.rocket.angle = finalTargetAngle;
          } // Movement


          this.multiplier += dt * 0.8;
          this.multiplierLabel && (this.multiplierLabel.string = this.multiplier.toFixed(2) + "x");
          var dx = 150 * dt;
          var dy = 30 * this.time * dt;
          this.rocket.position = this.rocket.position.add3f(dx, dy, 0);

          if (this.multiplier >= this.crashPoint) {
            this.gameOver();
          }
        }

        gameOver() {
          this.isRunning = false; // Stop fire & smoke

          this.stopEngineEffects(); // Show explosion at rocket position

          if (this.explosionNode && this.rocket) {
            var _this$explosionNode$g2;

            this.explosionNode.setPosition(this.rocket.position);
            this.explosionNode.active = true;
            (_this$explosionNode$g2 = this.explosionNode.getComponent(ParticleSystem2D)) == null || _this$explosionNode$g2.resetSystem();
          } // Hide rocket for better effect


          this.rocket && (this.rocket.active = false);

          if (this.multiplierLabel) {
            this.multiplierLabel.node.active = true;
            this.multiplierLabel.string = "CRASHED at " + this.crashPoint.toFixed(2) + "x";
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "rocket", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "fireNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "smokeNode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "explosionNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "multiplierLabel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "startButton", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "cashoutButton", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "betOneInput", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "betTwoInput", [_dec10], {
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
//# sourceMappingURL=e18b6ab84d205e2b24407d154a625361158085d1.js.map