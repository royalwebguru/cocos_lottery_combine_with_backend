System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Graphics, UITransform, Color, Vec2, _dec, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, Grid_js;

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
      UITransform = _cc.UITransform;
      Color = _cc.Color;
      Vec2 = _cc.Vec2;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "2986995XtxCWJ7oEW3TtzrY", "Grid.js", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Graphics', 'UITransform', 'Color', 'Vec2', 'RichText']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("Grid_js", Grid_js = (_dec = ccclass('Grid_js'), _dec(_class = (_class2 = class Grid_js extends Component {
        constructor(...args) {
          super(...args);
          this.g = null;
          this.width = 0;
          this.height = 0;
          this.values = [10, 20, 30, 40];

          _initializerDefineProperty(this, "maxPoints", _descriptor, this);

          // max points in graph
          _initializerDefineProperty(this, "dotSpacing", _descriptor2, this);

          this.crashValues = [1.02, 2.03, 50.3, 1.00];
        }

        // spacing for dotted line
        onEnable() {
          this.g = this.getComponent(Graphics);
          const ui = this.getComponent(UITransform);

          if (!ui) {
            console.error("UITransform missing on Graph node!");
            return;
          }

          this.width = ui.width;
          this.height = ui.height;
          this.drawGrid();
          this.drawGraph();
        }

        drawGrid() {
          const g = this.g;
          g.clear();
          const originX = -this.width / 2;
          const originY = -this.height / 2; // Draw axes

          g.lineWidth = 2;
          g.strokeColor = Color.WHITE;
          g.moveTo(originX, originY);
          g.lineTo(originX + this.width, originY); // X axis

          g.moveTo(originX, originY);
          g.lineTo(originX, originY + this.height); // Y axis

          g.stroke(); // Draw grid lines

          g.lineWidth = 1;
          g.strokeColor = new Color(120, 120, 120);
          const xCount = 10; // vertical lines

          const yCount = 5; // horizontal lines

          const stepX = this.width / xCount;
          const stepY = this.height / yCount; // vertical

          for (let i = 1; i < xCount; i++) {
            const x = originX + stepX * i;
            g.moveTo(x, originY);
            g.lineTo(x, originY + this.height);
          } // horizontal


          for (let i = 1; i < yCount; i++) {
            const y = originY + stepY * i;
            g.moveTo(originX, y);
            g.lineTo(originX + this.width, y);
          }

          g.stroke();
        }

        addValue(v) {
          this.values.push(v);
          if (this.values.length > this.maxPoints) this.values.shift();
          this.drawGraph();
        }

        drawGraph() {
          if (this.values.length < 2) return;
          const g = this.g; // Draw dotted line

          g.lineWidth = 2;
          g.strokeColor = Color.GREEN;
          const originX = -this.width / 2;
          const originY = -this.height / 2;
          const stepX = this.width / (this.maxPoints - 1);
          const scaleY = this.height / 100; // assuming max value = 100
          // Draw as dotted line

          for (let i = 0; i < this.values.length - 1; i++) {
            const start = new Vec2(originX + stepX * i, originY + this.values[i] * scaleY);
            const end = new Vec2(originX + stepX * (i + 1), originY + this.values[i + 1] * scaleY);
            this.drawDottedLine(start, end, this.dotSpacing);
          }

          g.stroke();
        }

        drawDottedLine(start, end, spacing) {
          const g = this.g;
          const dx = end.x - start.x;
          const dy = end.y - start.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const steps = Math.floor(dist / spacing);

          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const x = start.x + dx * t;
            const y = start.y + dy * t;
            g.moveTo(x, y);
            g.lineTo(x + 0.1, y + 0.1); // tiny line segment to simulate dot
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "maxPoints", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 50;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "dotSpacing", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 5;
        }
      })), _class2)) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=cc83ebcc9d49db4a9c463e7968ac947ab6632737.js.map