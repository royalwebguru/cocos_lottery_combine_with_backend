System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, UITransform, RichText, ScrollView, _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, CrashList;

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
      UITransform = _cc.UITransform;
      RichText = _cc.RichText;
      ScrollView = _cc.ScrollView;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "9996adKEjFDNpqy/wtK7QWH", "CrashList", undefined);

      __checkObsolete__(['_decorator', 'Component', 'UITransform', 'Color', 'RichText', 'ScrollView']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("CrashList", CrashList = (_dec = ccclass('CrashList'), _dec2 = property(RichText), _dec3 = property(ScrollView), _dec(_class = (_class2 = class CrashList extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "valueText", _descriptor, this);

          // RichText inside ScrollView Content
          _initializerDefineProperty(this, "scrollView", _descriptor2, this);

          // Drag ScrollView here
          this.values = [];
          this.maxItems = 30;
        }

        addCrashValue(v) {
          // Keep only last 30 values
          console.log("addCrashValue");

          if (this.values.length >= this.maxItems) {
            this.values.shift();
          }

          this.values.push(v);
          this.updateText();
        }

        updateText() {
          var parts = [];

          for (var val of this.values) {
            var color = '';
            if (val < 2.0) color = '#ff0000'; // red
            else if (val < 20.0) color = '#00ff00'; // green
            else color = '#ffd700'; // gold

            parts.push("<color=" + color + ">" + val.toFixed(2) + "x</color>");
          } // Join values with spacing


          this.valueText.string = parts.join('  '); // Update content width dynamically

          var content = this.scrollView.content;
          var contentTrans = content.getComponent(UITransform);
          var textWidth = this.valueText.node.getComponent(UITransform).width;
          var viewWidth = this.scrollView.node.getComponent(UITransform).width;
          contentTrans.width = Math.max(textWidth + 50, viewWidth); // Always scroll to newest value

          this.scheduleOnce(() => {
            this.scrollView.scrollToRight(0.2);
          }, 0);
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "valueText", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "scrollView", [_dec3], {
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
//# sourceMappingURL=9dd03fab75d75a691a5e9d081291e7f55df75dd1.js.map