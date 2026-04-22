import { _decorator, Component, Node, director  } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('MainMenu')
export class MainMenu_js extends Component {
    loadCrashScene() {
        director.loadScene("RocketCrashGameScene");
    }

    loadPredictScene() {
        director.loadScene("PredictScene");
    }
}


