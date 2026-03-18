// Scene1936.js
import GameState from './state.js';

class Scene1936 extends Phaser.Scene {
    constructor() {
        super({ key: 'Scene1936' });
    }

    preload() {
        this.load.image('bg1936','assets/bg1936.png');
    }

    create() {
        this.add.image(400,300,'bg1936');
        this.add.text(20,20,'1936–1939: Chính phủ Mặt trận Bình dân Pháp', { font:'16px monospace', fill:'#000' });
        this.showStats();

        const choices = [
            { text:'A. Tập trung dân chủ, báo chí công khai (lịch sử)', changes:{quanChung:50, longDan:20}, correct:true },
            { text:'B. Tiếp tục đấu tranh vũ trang', changes:{thoiCo:-40, lucLuong:10}, correct:false, badEnd:'missed_window' },
            { text:'C. Liên minh với tư sản', changes:{longDan:-20}, correct:false }
        ];
        this.createChoiceButtons(choices, 150);
    }

    createChoiceButtons(choices, startY) {
        choices.forEach((c,i) => {
            const btn = this.add.text(50, startY + i*60, c.text, { font:'14px monospace', fill:'#000', backgroundColor:'#fff' })
                .setInteractive({ useHandCursor:true })
                .on('pointerdown', () => {
                    GameState.modify(c.changes);
                    GameState.addDecision(4, c.text.charAt(0), c.correct);
                    if (c.badEnd === 'missed_window') {
                        this.scene.start('EndingScene', { ending:'missed_window' });
                    } else if (GameState.stats.lucLuong < 40) {
                        this.scene.start('EndingScene', { ending:'collapse1936' });
                    } else {
                        this.playMiniGame(() => this.scene.start('Scene1941'));
                    }
                });
        });
    }

    playMiniGame(callback) {
        const notice = this.add.text(400,550,'[Mini-game: xuất bản báo chí]', { font:'14px monospace', fill:'#000' }).setOrigin(0.5);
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

export default Scene1936;