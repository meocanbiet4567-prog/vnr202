// EndingScene.js
import GameState from './state.js';

class EndingScene extends Phaser.Scene {
    constructor() {
        super({ key: 'EndingScene' });
    }

    init(data) {
        this.ending = data.ending || 'unknown';
    }

    preload() {
        this.load.image('bgend','assets/bgend.png');
    }

    create() {
        this.add.image(400,300,'bgend');
        const s = GameState.stats;
        const leaderScore = GameState.computeLeaderScore();
        const similarity = GameState.computeSimilarity();

        let endingText = '';
        switch(this.ending) {
            case 'internal_split': endingText = 'Bad End 1: Chia rẽ nội bộ (1930)'; break;
            case 'early_suppression': endingText = 'Bad End 2: Phong trào bị đàn áp sớm (1931)'; break;
            case 'wrong_armed': endingText = 'Bad End 3: Khởi nghĩa vũ trang sớm thất bại'; break;
            case 'missed_window': endingText = 'Bad End 4: Bỏ lỡ cơ hội 1936'; break;
            case 'no_vietminh': endingText = 'Bad End 5: Không có Việt Minh, thất bại trước Nhật 1941'; break;
            case 'lost_opportunity': endingText = 'Bad End 6: Mất thời cơ 1945'; break;
            case 'premature_uprising': endingText = 'Bad End 7: Khởi nghĩa quá sớm 1944'; break;
            case 'true_victory': endingText = 'True End: Cách mạng Tháng Tám thành công'; break;
            default: endingText = 'Lịch sử đã rẽ sang hướng khác...';
        }

        this.add.text(20,50, endingText, { font:'20px monospace', fill:'#000' });

        this.add.text(20,120, `Chỉ số:\nĐoàn kết: ${s.longDan}\nLực lượng: ${s.lucLuong}\nQuần chúng: ${s.quanChung}\nThời cơ: ${s.thoiCo}`, { font:'16px monospace', fill:'#000' });
        this.add.text(20,260, `Leader score: ${leaderScore.toFixed(1)}`, { font:'16px monospace', fill:'#000' });
        this.add.text(20,300, `Bạn dẫn dắt giống lịch sử: ${similarity.toFixed(0)}%`, { font:'16px monospace', fill:'#000' });

        let rank = '';
        if (similarity >= 80) rank = 'Lãnh đạo xuất sắc';
        else if (similarity >= 60) rank = 'Chiến lược còn thiếu sót';
        else if (similarity >= 40) rank = 'Định hướng yếu';
        else rank = 'Lịch sử tan vỡ';
        this.add.text(20,340, `Xếp hạng: ${rank}`, { font:'16px monospace', fill:'#000' });

        const restart = this.add.text(300,500,'Chơi lại', { font:'20px monospace', fill:'#000', backgroundColor:'#fff' })
            .setInteractive({ useHandCursor:true })
            .on('pointerdown', () => {
                GameState.reset();
                this.scene.start('Scene1930');
            });
    }
}

export default EndingScene;