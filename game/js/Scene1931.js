// Scene1931.js: chapter 2 - Cao trào 1930-1931 và Xô Viết Nghệ Tĩnh
import GameState from './state.js';

class Scene1931 extends Phaser.Scene {
    constructor() {
        super({ key: 'Scene1931' });
    }

    preload() {
        this.load.image('bg1931','assets/bg1931.jpg');
    }

    create() {
        this.add.image(400,300,'bg1931');
        this.add.text(20,20,'1930-1931: Cao trào và Xô Viết Nghệ Tĩnh', { font:'16px monospace', fill:'#000' });
        this.showStats();

        const choices = [
            { text:'A. Liên minh công-nông, xây dựng Xô Viết (lịch sử)', changes:{quanChung:40}, correct:true },
            { text:'B. Chỉ tập trung công nhân, bỏ qua nông dân', changes:{quanChung:-50}, correct:false, badEnd:'suppressed1931' },
            { text:'C. Mở rộng quá nhanh', changes:{lucLuong:-20}, correct:false }
        ];

        this.createChoiceButtons(choices, 150);
    }

    createChoiceButtons(choices, startY) {
        choices.forEach((c,i) => {
            const btn = this.add.text(50, startY + i*60, c.text, { font:'14px monospace', fill:'#000', backgroundColor:'#fff' })
                .setInteractive({ useHandCursor: true })
                .on('pointerdown', () => {
                    GameState.modify(c.changes);
                    GameState.addDecision(2, c.text.charAt(0), c.correct);
                    if (c.badEnd === 'suppressed1931') {
                        this.scene.start('EndingScene', { ending:'early_suppression' });
                    } else {
                        this.playMiniGame(() => this.scene.start('Scene1932'));
                    }
                });
        });
    }

    playMiniGame(callback) {
        const notice = this.add.text(400,550,'[Mini-game: phân bổ cán bộ]', { font:'14px monospace', fill:'#000' }).setOrigin(0.5);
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

export default Scene1931;