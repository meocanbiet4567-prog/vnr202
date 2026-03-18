// Scene1945.js
import GameState from './state.js';

class Scene1945 extends Phaser.Scene {
    constructor() {
        super({ key: 'Scene1945' });
    }

    preload() {
        this.load.image('bg1945','assets/bg1945.png');
    }

    create() {
        this.add.image(400,300,'bg1945');
        this.add.text(20,20,'1945: Nhật đầu hàng, quyết định cuối cùng', { font:'16px monospace', fill:'#000' });
        this.showStats();

        const choices = [
            { text:'A. Chớp thời cơ, khởi nghĩa toàn quốc (lịch sử)', changes:{}, correct:true },
            { text:'B. Do dự, chờ Đồng Minh', changes:{}, correct:false, badEnd:'lost_opportunity' },
            { text:'C. Khởi nghĩa sớm trước đảo chính', changes:{lucLuong:-60}, correct:false, badEnd:'premature_uprising' }
        ];
        this.createChoiceButtons(choices, 150);
    }

    createChoiceButtons(choices, startY) {
        choices.forEach((c,i) => {
            const btn = this.add.text(50, startY + i*60, c.text, { font:'14px monospace', fill:'#000', backgroundColor:'#fff' })
                .setInteractive({ useHandCursor:true })
                .on('pointerdown', () => {
                    GameState.addDecision(6, c.text.charAt(0), c.correct);
                    this.playMiniGame(() => {
                        const s = GameState.stats;
                        // bad end from choice property takes precedence
                        // evaluate results after mini-game
                        this.scene.start('EndingScene', { ending:'true_victory' });
                    });
                });
        });
    }

    playMiniGame(callback) {
        const notice = this.add.text(400,550,'[Mini-game: lập kế hoạch khởi nghĩa]', { font:'14px monospace', fill:'#000' }).setOrigin(0.5);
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

export default Scene1945;