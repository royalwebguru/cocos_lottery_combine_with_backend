System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Graphics, Color, _dec, _dec2, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, RocketLoadingSpinner_js;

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
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "1686b02sKFGNoBc2BlbmLvR", "RocketLoadingSpinner.js", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Graphics', 'Color', 'Vec2']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("RocketLoadingSpinner_js", RocketLoadingSpinner_js = (_dec = ccclass('RocketLoadingSpinner_js'), _dec2 = property(Graphics), _dec(_class = (_class2 = class RocketLoadingSpinner_js extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "graphics", _descriptor, this);

          _initializerDefineProperty(this, "radius", _descriptor2, this);

          _initializerDefineProperty(this, "lineWidth", _descriptor3, this);

          // thin main arc
          this.duration = 5;
          this.elapsed = 0;
          this.progress = 0;
          this.completed = false;
          this.gold = new Color(255, 200, 40);
        }

        update(deltaTime) {
          if (!this.completed) {
            this.elapsed += deltaTime;
            this.progress = this.elapsed / this.duration * 360;

            if (this.progress >= 360) {
              this.progress = 360;
              this.completed = true;
            }
          }

          this.graphics.clear();
          var startAngle = Math.PI / 2;
          var endAngle = startAngle - this.progress * Math.PI / 180; // 🔹 Visible glow while drawing
          // Draw 2 semi-transparent thicker arcs behind main arc

          for (var i = 2; i > 0; i--) {
            this.graphics.lineWidth = this.lineWidth + i * 4; // thicker

            this.graphics.strokeColor = new Color(this.gold.r, this.gold.g, this.gold.b, 80 / i // higher opacity
            );
            this.graphics.arc(0, 0, this.radius, startAngle, endAngle, false);
            this.graphics.stroke();
          } // 🔹 Main gold arc


          this.graphics.lineWidth = this.lineWidth;
          this.graphics.strokeColor = this.gold;
          this.graphics.arc(0, 0, this.radius, startAngle, endAngle, false);
          this.graphics.stroke(); // 🔹 Dot at end while drawing

          if (!this.completed) {
            var x = Math.cos(endAngle) * this.radius;
            var y = Math.sin(endAngle) * this.radius;
            this.graphics.fillColor = this.gold;
            this.graphics.circle(x, y, this.lineWidth + 1.5);
            this.graphics.fill();
          } // 🔹 Bright dot at destination


          if (this.completed) {
            var _x = Math.cos(endAngle) * this.radius;

            var _y = Math.sin(endAngle) * this.radius;

            this.graphics.fillColor = new Color(255, 240, 180, 180);
            this.graphics.circle(_x, _y, this.lineWidth + 2);
            this.graphics.fill();
            this.graphics.fillColor = new Color(255, 255, 200);
            this.graphics.circle(_x, _y, this.lineWidth);
            this.graphics.fill();
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "graphics", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "radius", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 50;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "lineWidth", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 3;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=73c3e3b2422c7a93ccb8afcfca675a4bed5c4a04.js.map