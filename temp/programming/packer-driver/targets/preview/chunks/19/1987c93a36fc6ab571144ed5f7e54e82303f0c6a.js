System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, director, _dec, _class, _crd, ccclass, property, MainMenu_js;

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      director = _cc.director;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "df6feN3ag5I6Jk57aL27Kkz", "MainMenu.js", undefined);

      __checkObsolete__(['_decorator', 'Component', 'Node', 'director']);

      ({
        ccclass,
        property
      } = _decorator);

      _export("MainMenu_js", MainMenu_js = (_dec = ccclass('MainMenu_js'), _dec(_class = class MainMenu_js extends Component {
        loadCrashScene() {
          director.loadScene("RocketCrashGameScene");
        }

        loadPredictScene() {
          director.loadScene("PredictScene");
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=1987c93a36fc6ab571144ed5f7e54e82303f0c6a.js.map