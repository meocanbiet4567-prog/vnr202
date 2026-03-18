// Scene1941.js
import GameState from './state.js';

class Scene1941 extends Phaser.Scene {
    constructor() {
        super({ key: 'Scene1941' });
    }

    preload() {
        this.load.image('bg1941','assets/bg1941.png');
        this.load.image('hochiminh','assets/hochiminh.png');
    }

    create() {
        this.add.image(400,300,'bg1941');
        // thêm chân dung pixel Hồ Chí Minh
        this.add.image(700,450,'hochiminh').setScale(0.5);
        this.add.text(20,20,'1941: Hội nghị Trung ương 8 – thành lập Việt Minh', { font:'16px monospace', fill:'#000' });
        this.showStats();

        const choices = [
            { text:'A. Chuyển hướng dân tộc, lập Việt Minh (lịch sử)', changes:{longDan:60}, correct:true },
            { text:'B. Giữ nguyên chống phong kiến', changes:{lucLuong:-50}, correct:false, badEnd:'no_vietminh' },
            { text:'C. Dựa vào Đồng Minh', changes:{thoiCo:-30}, correct:false }
        ];
        this.createChoiceButtons(choices, 150);
    }

    createChoiceButtons(choices, startY) {
        choices.forEach((c,i) => {
            const btn = this.add.text(50, startY + i*60, c.text, { font:'14px monospace', fill:'#000', backgroundColor:'#fff' })
                .setInteractive({ useHandCursor:true })
                .on('pointerdown', () => {
                    GameState.modify(c.changes);
                    GameState.addDecision(5, c.text.charAt(0), c.correct);
                    if (c.badEnd) {
                        this.scene.start('EndingScene', { ending:c.badEnd });
                    } else {
                        this.playMiniGame(() => this.scene.start('Scene1945'));
                    }
                });
        });
    }

    playMiniGame(callback) {
        const notice = this.add.text(400,550,'[Mini-game: xây dựng mặt trận]', { font:'14px monospace', fill:'#000' }).setOrigin(0.5);
        this.time.delayedCall(1500, () => { notice.destroy(); callback(); });
    }

    showStats() {
        const s = GameState.stats;
        const startX = 500;
        let y = 20;
        const barWidth = 200;
        const barHeight = 12;
        const drawBar = (label, value, color) => {
            this.add.text(startX, y, label, { font:'12px monospace', fill:'#000' });
            const g = this.add.graphics();
            g.fillStyle(color, 1);
            g.fillRect(startX + 80, y + 2, barWidth * (value/100), barHeight);
            g.lineStyle(1,0x000000);
            g.strokeRect(startX + 80, y + 2, barWidth, barHeight);
            y += 25;
        };
        drawBar('Đoàn kết', s.longDan, 0x00ff00);
        drawBar('Lực lượng', s.lucLuong, 0x00ff00);
        drawBar('Quần chúng', s.quanChung, 0xff0000);
        drawBar('Thời cơ', s.thoiCo, 0x0000ff);
    }

    formatStats(s) {
        return `Đoàn kết: ${s.longDan}\nLực lượng: ${s.lucLuong}\nQuần chúng: ${s.quanChung}\nThời cơ: ${s.thoiCo}`;
    }
}

export default Scene1941;