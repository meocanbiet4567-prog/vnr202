// Scene1930.js
import GameState from './state.js';

class Scene1930 extends Phaser.Scene {
    constructor() {
        super({ key: 'Scene1930' });
    }

    preload() {
        // placeholder background asset
        this.load.image('bg1930', 'assets/bg1930.png');
    }

    create() {
        this.add.image(400,300,'bg1930');
        this.add.text(20,20,'1930: Sự ra đời Đảng - Hợp nhất các tổ chức cộng sản', { font:'16px monospace', fill:'#000' });
        this.showStats();

        // chapter 1 choices
        const choices = [
            { text:'A. Hợp nhất và thông qua Chính cương (lịch sử)', changes:{longDan:50}, correct:true },
            { text:'B. Không hợp nhất, tranh chấp nội bộ', changes:{longDan:-100}, correct:false, badEnd:'internal_split' },
            { text:'C. Dựa vào nước ngoài (Phan Bội Châu)', changes:{lucLuong:-30}, correct:false }
        ];

        this.createChoiceButtons(choices, 150);
    }

    createChoiceButtons(choices, startY) {
        choices.forEach((c,i) => {
            const btn = this.add.text(50, startY + i*60, c.text, { font:'14px monospace', fill:'#000', backgroundColor:'#fff' })
                .setInteractive({ useHandCursor: true })
                .on('pointerdown', () => {
                    GameState.modify(c.changes);
                    GameState.addDecision(1, c.text.charAt(0), c.correct);
                    // fail condition
                    // immediate bad end for internal split
                    if (c.badEnd === 'internal_split') {
                        this.scene.start('EndingScene', { ending:'internal_split' });
                    } else {
                        // placeholder mini-game before advancing
                        this.playMiniGame(() => this.scene.start('Scene1931'));
                    }
                });
        });
    }

    playMiniGame(callback) {
        const notice = this.add.text(400,550,'[Mini-game placeholder]', { font:'14px monospace', fill:'#000' }).setOrigin(0.5);
        this.time.delayedCall(1500, () => {
            notice.destroy();
            callback();
        });
    }

    showStats() {
        const s = GameState.stats;
        // draw simple bars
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

export default Scene1930;