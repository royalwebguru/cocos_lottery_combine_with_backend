System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Button, Label, UITransform, Color, Vec3, SocketManager, _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _crd, ccclass, property, UserBalance;

  function _initializerDefineProperty(target, property, descriptor, context) { if (!descriptor) return; Object.defineProperty(target, property, { enumerable: descriptor.enumerable, configurable: descriptor.configurable, writable: descriptor.writable, value: descriptor.initializer ? descriptor.initializer.call(context) : void 0 }); }

  function _applyDecoratedDescriptor(target, property, decorators, descriptor, context) { var desc = {}; Object.keys(descriptor).forEach(function (key) { desc[key] = descriptor[key]; }); desc.enumerable = !!desc.enumerable; desc.configurable = !!desc.configurable; if ('value' in desc || desc.initializer) { desc.writable = true; } desc = decorators.slice().reverse().reduce(function (desc, decorator) { return decorator(target, property, desc) || desc; }, desc); if (context && desc.initializer !== void 0) { desc.value = desc.initializer ? desc.initializer.call(context) : void 0; desc.initializer = undefined; } if (desc.initializer === void 0) { Object.defineProperty(target, property, desc); desc = null; } return desc; }

  function _initializerWarningHelper(descriptor, context) { throw new Error('Decorating class property failed. Please ensure that ' + 'transform-class-properties is enabled and runs after the decorators transform.'); }

  function _reportPossibleCrUseOfSocketManager(extras) {
    _reporterNs.report("SocketManager", "./SocketManager", _context.meta, extras);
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
      Button = _cc.Button;
      Label = _cc.Label;
      UITransform = _cc.UITransform;
      Color = _cc.Color;
      Vec3 = _cc.Vec3;
    }, function (_unresolved_2) {
      SocketManager = _unresolved_2.SocketManager;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "274abse22tHDr8nC139Dbeb", "UserBalance", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Button', 'Label', 'UITransform', 'Color', 'Vec3']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("UserBalance", UserBalance = (_dec = ccclass('UserBalance'), _dec2 = property(Node), _dec3 = property(Node), _dec(_class = (_class2 = class UserBalance extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "dropdownButton", _descriptor, this);

          _initializerDefineProperty(this, "optionsPanel", _descriptor2, this);

          this.optionsData = [];
          this.selectedCurrencyId = 0;
          this.selectedCurrency = null;
        }

        start() {
          this.optionsPanel.active = false;
          this.dropdownButton.getComponent(Button).node.on('click', () => {
            this.optionsPanel.active = !this.optionsPanel.active;
          });
          this.generateOptions();
          this.initSocketListeners();
        }

        setBalances(balances) {
          this.optionsData = balances;
          this.generateOptions();
          this.setDefaultSelection();
        }

        initSocketListeners() {
          var socketManager = (_crd && SocketManager === void 0 ? (_reportPossibleCrUseOfSocketManager({
            error: Error()
          }), SocketManager) : SocketManager).getInstance(); // Listen for initial balances sent on connection

          socketManager.on("user-balances", data => {
            this.optionsData = data.balances;
            this.generateOptions();
            this.setDefaultSelection();
          }); // Listen for betAccepted events that include updated balances

          socketManager.on("betAccepted", data => {
            if (data.balances) {
              this.optionsData = data.balances;
              this.generateOptions();
              this.setDefaultSelection();
            }
          });
        }

        generateOptions() {
          this.optionsPanel.removeAllChildren();
          var panelWidth = this.optionsPanel.getComponent(UITransform).width;
          this.optionsData.forEach(option => {
            var optionNode = new Node(option.currency + "-" + option.amount); // Set size

            var transform = optionNode.addComponent(UITransform);
            console.log(panelWidth, "::::::::::::::::");
            transform.setContentSize(panelWidth, 40); // Label

            var label = optionNode.addComponent(Label);
            label.string = option.currency + " - " + option.amount;
            label.color = new Color(0, 0, 255);
            label.fontSize = 20; // set font size

            label.horizontalAlign = Label.HorizontalAlign.CENTER; // LEFT, CENTER, RIGHT

            label.verticalAlign = Label.VerticalAlign.CENTER; // TOP, CENTER, BOTTOM
            // Button

            var btn = optionNode.addComponent(Button);
            btn.node.on('click', () => this.selectOption(option));
            btn.node.on(Node.EventType.MOUSE_ENTER, () => {
              label.color = new Color(255, 0, 0); // change text color on hover

              optionNode.scale = new Vec3(1.05, 1.05, 1); // slightly enlarge
            });
            btn.node.on(Node.EventType.MOUSE_LEAVE, () => {
              label.color = new Color(0, 0, 255); // revert color

              optionNode.scale = new Vec3(1, 1, 1);
            });
            optionNode.setParent(this.optionsPanel);
          });
        }

        selectOption(selected) {
          this.selectedCurrency = selected.currency; // store currency

          this.selectedCurrencyId = selected.id; // store id

          this.dropdownButton.getComponentInChildren(Label).string = selected.currency + " - " + selected.amount;
          this.optionsPanel.active = false;
        }

        getSelectedBalance() {
          var selected = this.optionsData.find(b => b.id === this.selectedCurrencyId);
          return selected ? selected : null;
        }

        setDefaultSelection() {
          if (this.optionsData.length === 0) return; // If nothing selected yet OR selected currency no longer exists

          var existing = this.optionsData.find(b => b.id === this.selectedCurrencyId);
          var defaultOption = existing || this.optionsData[0];
          this.selectedCurrencyId = defaultOption.id;
          this.selectedCurrency = defaultOption.currency; // Update dropdown button label

          var label = this.dropdownButton.getComponentInChildren(Label);

          if (label) {
            label.string = defaultOption.currency + " - " + defaultOption.amount;
          }
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "dropdownButton", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "optionsPanel", [_dec3], {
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
//# sourceMappingURL=8d084b258d35f0f5b0f7c1757156377ef5c4215f.js.map