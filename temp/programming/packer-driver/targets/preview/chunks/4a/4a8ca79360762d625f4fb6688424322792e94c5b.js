System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, Node, Label, UITransform, ScrollView, Color, Sprite, SpriteFrame, _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _crd, ccclass, property, UsersBetList;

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
      UITransform = _cc.UITransform;
      ScrollView = _cc.ScrollView;
      Color = _cc.Color;
      Sprite = _cc.Sprite;
      SpriteFrame = _cc.SpriteFrame;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "8ed21kZnqpPKYgVNzpFFZHM", "UsersBetList", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'Label', 'UITransform', 'ScrollView', 'Color', 'Sprite', 'SpriteFrame']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("UsersBetList", UsersBetList = (_dec = ccclass('UsersBetList'), _dec2 = property(Node), _dec3 = property(ScrollView), _dec4 = property(SpriteFrame), _dec5 = property(SpriteFrame), _dec6 = property(SpriteFrame), _dec(_class = (_class2 = class UsersBetList extends Component {
        constructor() {
          super(...arguments);

          _initializerDefineProperty(this, "content", _descriptor, this);

          _initializerDefineProperty(this, "scrollView", _descriptor2, this);

          _initializerDefineProperty(this, "normalIcon", _descriptor3, this);

          _initializerDefineProperty(this, "bettingIcon", _descriptor4, this);

          _initializerDefineProperty(this, "finishedIcon", _descriptor5, this);

          this.itemHeight = 40;
          this.visibleCount = 20;
          this.bufferCount = 5;
          this.items = [];
          this.users = [];
          this.loading = false;
          this.viewWidth = 0;
          this.iconSize = 24;
        }

        start() {
          var view = this.scrollView.node.getChildByName("view");
          this.viewWidth = view.getComponent(UITransform).width;
          var totalCreate = this.visibleCount + this.bufferCount;

          for (var i = 0; i < totalCreate; i++) {
            var item = this.createItem();
            this.content.addChild(item);
            this.items.push(item);
          }

          this.loadMoreUsers();
          this.scrollView.node.on('scrolling', this.onScrolling, this);
        }

        onScrolling() {
          var offsetY = this.scrollView.getScrollOffset().y;
          var maxOffsetY = this.scrollView.getMaxScrollOffset().y;

          if (offsetY >= maxOffsetY - 5 && !this.loading) {
            this.loading = true;
            this.loadMoreUsers();
          }

          this.updateVisibleItems();
        }

        loadMoreUsers() {
          this.scheduleOnce(() => {
            var startIndex = this.users.length;

            for (var i = 0; i < 100; i++) {
              this.users.push({
                id: startIndex + i,
                name: "User_" + (startIndex + i),
                score: Math.floor(Math.random() * 1000),
                status: Math.floor(Math.random() * 3)
              });
            }

            var trans = this.content.getComponent(UITransform);
            trans.setContentSize(this.viewWidth, this.users.length * this.itemHeight);
            this.updateVisibleItems();
            this.loading = false;
          }, 0.2);
        }

        updateVisibleItems() {
          var scrollY = this.scrollView.getScrollOffset().y;
          var startIndex = Math.floor(scrollY / this.itemHeight);

          for (var i = 0; i < this.items.length; i++) {
            var userIndex = startIndex + i;
            var item = this.items[i];

            if (userIndex < 0 || userIndex >= this.users.length) {
              item.active = false;
              continue;
            }

            item.active = true;
            item.setPosition(0, -userIndex * this.itemHeight, 0);
            var user = this.users[userIndex];
            var nameLabel = item.nameLabel;
            var scoreLabel = item.scoreLabel;
            var statusIcon = item.statusIcon;
            nameLabel.string = user.name;
            scoreLabel.string = "$" + user.score; // Status color & icon

            if (user.status === 1) {
              nameLabel.color = new Color(0, 255, 0);
              scoreLabel.color = new Color(0, 255, 0);
              statusIcon.spriteFrame = this.bettingIcon;
            } else if (user.status === 2) {
              nameLabel.color = new Color(150, 150, 150);
              scoreLabel.color = new Color(150, 150, 150);
              statusIcon.spriteFrame = this.finishedIcon;
            } else {
              nameLabel.color = new Color(255, 255, 255);
              scoreLabel.color = new Color(255, 255, 255);
              statusIcon.spriteFrame = this.normalIcon;
            } // Fix icon size


            var iconTrans = statusIcon.node.getComponent(UITransform);
            iconTrans.setContentSize(this.iconSize, this.iconSize);
          }
        }

        createItem() {
          var node = new Node();
          var trans = node.addComponent(UITransform);
          trans.setContentSize(this.viewWidth, this.itemHeight);
          trans.anchorX = 0;
          trans.anchorY = 1; // Status icon

          var iconNode = new Node();
          var iconTrans = iconNode.addComponent(UITransform);
          iconTrans.setContentSize(20, 20);
          iconTrans.anchorX = 0;
          iconTrans.anchorY = 0.5;
          iconNode.setPosition(10, -this.itemHeight / 2, 0);
          var iconSprite = iconNode.addComponent(Sprite);
          node.addChild(iconNode); // Name label

          var nameNode = new Node();
          var nameTrans = nameNode.addComponent(UITransform);
          nameTrans.setContentSize(this.viewWidth * 0.55, this.itemHeight);
          nameTrans.anchorX = 0;
          nameTrans.anchorY = 0.5;
          nameNode.setPosition(40, -this.itemHeight / 2, 0);
          var nameLabel = nameNode.addComponent(Label);
          nameLabel.fontSize = 20;
          nameLabel.horizontalAlign = 0;
          nameLabel.verticalAlign = 1;
          nameLabel.overflow = 1;
          node.addChild(nameNode); // Score label

          var scoreNode = new Node();
          var scoreTrans = scoreNode.addComponent(UITransform);
          scoreTrans.setContentSize(this.viewWidth * 0.4, this.itemHeight);
          scoreTrans.anchorX = 1;
          scoreTrans.anchorY = 0.5;
          scoreNode.setPosition(this.viewWidth - 30, -this.itemHeight / 2, 0);
          var scoreLabel = scoreNode.addComponent(Label);
          scoreLabel.fontSize = 20;
          scoreLabel.horizontalAlign = 2;
          scoreLabel.verticalAlign = 1;
          node.addChild(scoreNode); // Store references

          node.nameLabel = nameLabel;
          node.scoreLabel = scoreLabel;
          node.statusIcon = iconSprite;
          return node;
        }

      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec2], {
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
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "normalIcon", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "bettingIcon", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "finishedIcon", [_dec6], {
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
//# sourceMappingURL=4a8ca79360762d625f4fb6688424322792e94c5b.js.map