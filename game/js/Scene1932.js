// Scene1932.js: chapter 3 - Thoái trào và phục hồi (1932-1935)
import GameState from './state.js';

class Scene1932 extends Phaser.Scene {
    constructor() {
        super({ key: 'Scene1932' });
    }

    preload() {
        this.load.image('bg1932','assets/bg1932.jpg');
    }

    create() {
        this.add.image(400,300,'bg1932');
        this.add.text(20,20,'1932-1935: Thoái trào và phục hồi Đảng', { font:'16px monospace', fill:'#000' });
        this.showStats();

        const choices = [
            { text:'A. Bám dân, khôi phục bí mật (lịch sử)', changes:{longDan:30}, correct:true },
            { text:'B. Khởi nghĩa vũ trang sớm', changes:{lucLuong:-100}, correct:false, badEnd:'wrong_armed' },
            { text:'C. Hợp tác với phong kiến', changes:{quanChung:-30}, correct:false }
        ];

        this.createChoiceButtons(choices, 150);
    }

    createChoiceButtons(choices, startY) {
        choices.forEach((c,i) => {
            const btn = this.add.text(50, startY + i*60, c.text, { font:'14px monospace', fill:'#000', backgroundColor:'#fff' })
                .setInteractive({ useHandCursor: true })
                .on('pointerdown', () => {
                    GameState.modify(c.changes);
                    GameState.addDecision(3, c.text.charAt(0), c.correct);
                    if (c.badEnd === 'wrong_armed') {
                        this.scene.start('EndingScene', { ending:'wrong_armed' });
                    } else {
                        this.playMiniGame(() => this.scene.start('Scene1936'));
                    }
                });
        });
    }

    playMiniGame(callback) {
        const notice = this.add.text(400,550,'[Mini-game: xây dựng mạng lưới bí mật]', { font:'14px monospace', fill:'#000' }).setOrigin(0.5);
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

export default Scene1932;