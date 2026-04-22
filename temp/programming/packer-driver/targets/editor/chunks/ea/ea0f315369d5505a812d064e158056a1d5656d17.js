System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Graphics, UITransform, Color, Vec2, _dec, _dec2, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, GridGroup;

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

      _cclegacy._RF.push({}, "6bd205lqStO/a+ijWWJWFBi", "GridGroup", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Graphics', 'UITransform', 'Color', 'Vec2', 'RichText']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("GridGroup", GridGroup = (_dec = ccclass('GridGroup'), _dec2 = property(Graphics), _dec(_class = (_class2 = class GridGroup extends Component {
        constructor(...args) {
          super(...args);

          _initializerDefineProperty(this, "g", _descriptor, this);

          // Assign in inspector or fallback to getComponent
          this.width = 0;
          this.height = 0;
          this.values = [10, 20, 30, 40];

          _initializerDefineProperty(this, "maxPoints", _descriptor2, this);

          // max points in graph
          _initializerDefineProperty(this, "dotSpacing", _descriptor3, this);
        }

        // spacing for dotted line
        start() {}

        addCrashValue(v) {
          this.values.push(v);
          this.updateText();
        }

        updateText() {
          const parts = [];

          for (let val of this.values) {
            let color = '';
            if (val < 2.0) color = '#ff0000'; // red
            else if (val < 20.0) color = '#00ff00'; // green
            else color = '#ffd700'; // gold
            // Add RichText formatting

            parts.push(`<color=${color}>${val.toFixed(2)}x</color>`);
          } // Join with spaces
          // this.value.string = parts.join('  ');

        }

        onEnable() {
          // 1️⃣ Assign Graphics if not assigned in inspector
          if (!this.g) {
            this.g = this.getComponent(Graphics);
          }

          if (!this.g) {
            console.error("Graphics component missing! Add it to the node or assign in inspector.");
            return;
          } // 2️⃣ Get UITransform safely


          const ui = this.getComponent(UITransform);

          if (!ui) {
            console.error("UITransform missing on node!");
            return;
          }

          this.width = ui.width;
          this.height = ui.height; // 3️⃣ Draw

          this.drawGrid();
          this.drawGraph();
        }
        /** Add a new value to the graph */


        addValue(v) {
          this.values.push(v);
          if (this.values.length > this.maxPoints) this.values.shift();
          this.drawGraph();
        }
        /** Draw the grid */


        drawGrid() {
          if (!this.g) return;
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
          const stepY = this.height / yCount;

          for (let i = 1; i < xCount; i++) {
            const x = originX + stepX * i;
            g.moveTo(x, originY);
            g.lineTo(x, originY + this.height);
          }

          for (let i = 1; i < yCount; i++) {
            const y = originY + stepY * i;
            g.moveTo(originX, y);
            g.lineTo(originX + this.width, y);
          }

          g.stroke();
        }
        /** Draw the dotted line graph */


        drawGraph() {
          if (!this.g) return;
          if (this.values.length < 2) return;
          const g = this.g;
          g.lineWidth = 2;
          g.strokeColor = Color.GREEN;
          const originX = -this.width / 2;
          const originY = -this.height / 2;
          const stepX = this.width / (this.maxPoints - 1);
          const scaleY = this.height / 100; // assuming max value = 100

          for (let i = 0; i < this.values.length - 1; i++) {
            const start = new Vec2(originX + stepX * i, originY + this.values[i] * scaleY);
            const end = new Vec2(originX + stepX * (i + 1), originY + this.values[i + 1] * scaleY);
            this.drawDottedLine(start, end, this.dotSpacing);
          }

          g.stroke();
        }
        /** Draw a dotted line between two points */


        drawDottedLine(start, end, spacing) {
          if (!this.g) return;
          const g = this.g;
          const dx = end.x - start.x;
          const dy = end.y - start.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const steps = Math.max(1, Math.floor(dist / spacing)); // avoid division by zero

          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const x = start.x + dx * t;
            const y = start.y + dy * t;
            g.moveTo(x, y);
            g.lineTo(x + 0.1, y + 0.1); // tiny segment to simulate dot
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "g", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "maxPoints", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function () {
          return 50;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "dotSpacing", [property], {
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
//# sourceMappingURL=ea0f315369d5505a812d064e158056a1d5656d17.js.map