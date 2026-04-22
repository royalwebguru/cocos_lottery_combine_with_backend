System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Graphics, UITransform, Color, Vec2, RichText, _dec, _dec2, _class, _class2, _descriptor, _descriptor2, _descriptor3, _crd, ccclass, property, Graph_js;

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
      RichText = _cc.RichText;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "7043csEqrVOCp0B5yyINZ8z", "Graph.js", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Graphics', 'UITransform', 'Color', 'Vec2', 'RichText']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("Graph_js", Graph_js = (_dec = ccclass('Graph'), _dec2 = property(RichText), _dec(_class = (_class2 = class Graph_js extends Component {
        constructor() {
          super(...arguments);
          this.g = null;
          this.width = 0;
          this.height = 0;
          this.values = [10, 20, 30, 40];

          _initializerDefineProperty(this, "valueText", _descriptor, this);

          // Drag a RichText node here
          _initializerDefineProperty(this, "maxPoints", _descriptor2, this);

          // max points in graph
          _initializerDefineProperty(this, "dotSpacing", _descriptor3, this);

          this.crashValues = [1.02, 2.03, 50.3, 1.00];
        }

        // spacing for dotted line
        onEnable() {
          this.g = this.getComponent(Graphics);
          var ui = this.getComponent(UITransform);

          if (!ui) {
            console.error("UITransform missing on Graph node!");
            return;
          }

          this.width = ui.width;
          this.height = ui.height;
          this.drawGrid();
          this.drawGraph();
        }

        addCrashValue(v) {
          this.crashValues.push(v);
          this.updateText();
        }

        updateText() {
          var parts = [];

          for (var val of this.crashValues) {
            var color = '';
            if (val < 2.0) color = '#ff0000'; // red
            else if (val < 20.0) color = '#00ff00'; // green
            else color = '#ffd700'; // gold
            // Add RichText formatting

            parts.push("<color=" + color + ">" + val.toFixed(2) + "x</color>");
          } // Join with spaces


          this.valueText.string = parts.join('  ');
        }

        drawGrid() {
          var g = this.g;
          g.clear();
          var originX = -this.width / 2;
          var originY = -this.height / 2; // Draw axes

          g.lineWidth = 2;
          g.strokeColor = Color.WHITE;
          g.moveTo(originX, originY);
          g.lineTo(originX + this.width, originY); // X axis

          g.moveTo(originX, originY);
          g.lineTo(originX, originY + this.height); // Y axis

          g.stroke(); // Draw grid lines

          g.lineWidth = 1;
          g.strokeColor = new Color(120, 120, 120);
          var xCount = 10; // vertical lines

          var yCount = 5; // horizontal lines

          var stepX = this.width / xCount;
          var stepY = this.height / yCount; // vertical

          for (var i = 1; i < xCount; i++) {
            var x = originX + stepX * i;
            g.moveTo(x, originY);
            g.lineTo(x, originY + this.height);
          } // horizontal


          for (var _i = 1; _i < yCount; _i++) {
            var y = originY + stepY * _i;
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
          var g = this.g; // Draw dotted line

          g.lineWidth = 2;
          g.strokeColor = Color.GREEN;
          var originX = -this.width / 2;
          var originY = -this.height / 2;
          var stepX = this.width / (this.maxPoints - 1);
          var scaleY = this.height / 100; // assuming max value = 100
          // Draw as dotted line

          for (var i = 0; i < this.values.length - 1; i++) {
            var start = new Vec2(originX + stepX * i, originY + this.values[i] * scaleY);
            var end = new Vec2(originX + stepX * (i + 1), originY + this.values[i + 1] * scaleY);
            this.drawDottedLine(start, end, this.dotSpacing);
          }

          g.stroke();
        }

        drawDottedLine(start, end, spacing) {
          var g = this.g;
          var dx = end.x - start.x;
          var dy = end.y - start.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var steps = Math.floor(dist / spacing);

          for (var i = 0; i <= steps; i++) {
            var t = i / steps;
            var x = start.x + dx * t;
            var y = start.y + dy * t;
            g.moveTo(x, y);
            g.lineTo(x + 0.1, y + 0.1); // tiny line segment to simulate dot
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "valueText", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "maxPoints", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 50;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "dotSpacing", [property], {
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
//# sourceMappingURL=6227ce56a6ef3fdb17bb1525e6764cda9f8f575f.js.map