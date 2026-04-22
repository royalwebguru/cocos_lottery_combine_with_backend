System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Graphics, Color, Label, _dec, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, RocketLoadingSpinner;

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
      Graphics = _cc.Graphics;
      Color = _cc.Color;
      Label = _cc.Label;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "1686b02sKFGNoBc2BlbmLvR", "RocketLoadingSpinner", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Graphics', 'Color', 'Label']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("RocketLoadingSpinner", RocketLoadingSpinner = (_dec = ccclass('RocketLoadingSpinner'), _dec(_class = (_class2 = class RocketLoadingSpinner extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "radius", _descriptor, this);

          _initializerDefineProperty(this, "lineWidth", _descriptor2, this);

          _initializerDefineProperty(this, "duration", _descriptor3, this);

          this.graphics = null;
          this.loadingLabel = null;
          this.elapsed = 0;
          this.progress = 0;
          this.completed = false;
          this.customMessage = "Starting in";
          this.endMessage = "Go!";
          this.gold = new Color(255, 200, 40);
        }

        onLoad() {
          var circleNode = this.node.getChildByName("CircleSpinner");
          var labelNode = this.node.getChildByName("LoadingLabel");
          this.graphics = (circleNode == null ? void 0 : circleNode.getComponent(Graphics)) || null;
          this.loadingLabel = (labelNode == null ? void 0 : labelNode.getComponent(Label)) || null;
        } // 🔥 Start spinner with dynamic duration & text


        startWithDuration(duration, beforeText, endText) {
          this.duration = duration;
          this.customMessage = beforeText || "Starting in";
          this.endMessage = endText || "Go!";
          this.reset();
          this.node.active = true;
        }

        show() {
          this.node.active = true;
          this.reset();
        }

        hide() {
          this.node.active = false;
        }

        reset() {
          this.elapsed = 0;
          this.progress = 0;
          this.completed = false;
        }

        update(dt) {
          if (!this.graphics || this.completed) return;
          this.elapsed += dt;
          this.progress = this.elapsed / this.duration * 360;
          var remain = Math.max(0, this.duration - this.elapsed);

          if (this.loadingLabel) {
            this.loadingLabel.string = this.customMessage + " " + remain.toFixed(1) + "s";
          }

          if (this.progress >= 360) {
            this.progress = 360;
            this.completed = true;

            if (this.loadingLabel) {
              this.loadingLabel.string = this.endMessage;
            } // 🔥 Notify game


            this.node.emit("spinner-finished");
          }

          this.draw();
        }

        draw() {
          if (!this.graphics) return;
          this.graphics.clear();
          var startAngle = Math.PI / 2;
          var endAngle = startAngle - this.progress * Math.PI / 180;
          this.graphics.lineWidth = this.lineWidth;
          this.graphics.strokeColor = this.gold;
          this.graphics.arc(0, 0, this.radius, startAngle, endAngle, false);
          this.graphics.stroke();
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "radius", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 75;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "lineWidth", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 3;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "duration", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 5;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=8e20129e4688cf3bc3399f64ea6b71e762d63efe.js.map