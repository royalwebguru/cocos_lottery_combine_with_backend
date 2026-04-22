import { _decorator, Component, Node, Label, UITransform, ScrollView, Color, Sprite, SpriteFrame } from 'cc';
const { ccclass, property } = _decorator;

type UserData = {
    id: number;
    name: string;
    score: number;
    status: number; // 0 normal, 1 betting, 2 finished
};

@ccclass('UsersBetList')
export class UsersBetList extends Component {

    @property(Node)
    content: Node = null!;

    @property(ScrollView)
    scrollView: ScrollView = null!;

    @property(SpriteFrame)
    normalIcon: SpriteFrame = null!;

    @property(SpriteFrame)
    bettingIcon: SpriteFrame = null!;

    @property(SpriteFrame)
    finishedIcon: SpriteFrame = null!;

    private itemHeight = 40;
    private visibleCount = 20;
    private bufferCount = 5;

    private items: Node[] = [];
    private users: UserData[] = [];
    private loading = false;

    private viewWidth = 0;
    private iconSize = 24;

    start() {
        let view = this.scrollView.node.getChildByName("view")!;
        this.viewWidth = view.getComponent(UITransform)!.width;

        let totalCreate = this.visibleCount + this.bufferCount;
        for (let i = 0; i < totalCreate; i++) {
            let item = this.createItem();
            this.content.addChild(item);
            this.items.push(item);
        }

        this.loadMoreUsers();

        this.scrollView.node.on('scrolling', this.onScrolling, this);
    }

    private onScrolling() {
        let offsetY = this.scrollView.getScrollOffset().y;
        let maxOffsetY = this.scrollView.getMaxScrollOffset().y;

        if (offsetY >= maxOffsetY - 5 && !this.loading) {
            this.loading = true;
            this.loadMoreUsers();
        }

        this.updateVisibleItems();
    }

    private loadMoreUsers() {
        this.scheduleOnce(() => {
            let startIndex = this.users.length;

            for (let i = 0; i < 100; i++) {
                this.users.push({
                    id: startIndex + i,
                    name: "User_" + (startIndex + i),
                    score: Math.floor(Math.random() * 1000),
                    status: Math.floor(Math.random() * 3)
                });
            }

            let trans = this.content.getComponent(UITransform)!;
            trans.setContentSize(this.viewWidth, this.users.length * this.itemHeight);

            this.updateVisibleItems();
            this.loading = false;
        }, 0.2);
    }

    private updateVisibleItems() {
        let scrollY = this.scrollView.getScrollOffset().y;
        let startIndex = Math.floor(scrollY / this.itemHeight);

        for (let i = 0; i < this.items.length; i++) {
            let userIndex = startIndex + i;
            let item = this.items[i];

            if (userIndex < 0 || userIndex >= this.users.length) {
                item.active = false;
                continue;
            }

            item.active = true;
            item.setPosition(0, -userIndex * this.itemHeight, 0);

            let user = this.users[userIndex];

            let nameLabel = (item as any).nameLabel as Label;
            let scoreLabel = (item as any).scoreLabel as Label;
            let statusIcon = (item as any).statusIcon as Sprite;

            nameLabel.string = user.name;
            scoreLabel.string = "$" + user.score;

            // Status color & icon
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
            }

            // Fix icon size
            let iconTrans = statusIcon.node.getComponent(UITransform)!;
            iconTrans.setContentSize(this.iconSize, this.iconSize);
        }
    }

    private createItem(): Node {
        let node = new Node();
        let trans = node.addComponent(UITransform);
        trans.setContentSize(this.viewWidth, this.itemHeight);
        trans.anchorX = 0;
        trans.anchorY = 1;

        // Status icon
        let iconNode = new Node();
        let iconTrans = iconNode.addComponent(UITransform);
        iconTrans.setContentSize(20, 20);
        iconTrans.anchorX = 0;
        iconTrans.anchorY = 0.5;
        iconNode.setPosition(10, -this.itemHeight / 2, 0);

        let iconSprite = iconNode.addComponent(Sprite);
        node.addChild(iconNode);

        // Name label
        let nameNode = new Node();
        let nameTrans = nameNode.addComponent(UITransform);
        nameTrans.setContentSize(this.viewWidth * 0.55, this.itemHeight);
        nameTrans.anchorX = 0;
        nameTrans.anchorY = 0.5;
        nameNode.setPosition(40, -this.itemHeight / 2, 0);

        let nameLabel = nameNode.addComponent(Label);
        nameLabel.fontSize = 20;
        nameLabel.horizontalAlign = 0;
        nameLabel.verticalAlign = 1;
        nameLabel.overflow = 1;

        node.addChild(nameNode);

        // Score label
        let scoreNode = new Node();
        let scoreTrans = scoreNode.addComponent(UITransform);
        scoreTrans.setContentSize(this.viewWidth * 0.4, this.itemHeight);
        scoreTrans.anchorX = 1;
        scoreTrans.anchorY = 0.5;
        scoreNode.setPosition(this.viewWidth - 30, -this.itemHeight / 2, 0);

        let scoreLabel = scoreNode.addComponent(Label);
        scoreLabel.fontSize = 20;
        scoreLabel.horizontalAlign = 2;
        scoreLabel.verticalAlign = 1;

        node.addChild(scoreNode);

        // Store references
        (node as any).nameLabel = nameLabel;
        (node as any).scoreLabel = scoreLabel;
        (node as any).statusIcon = iconSprite;

        return node;
    }
}