/*
  state.js
  Shared game state: stats, history path, update helpers.
*/

const GameState = {
    stats: {
        longDan: 50,
        lucLuong: 50,
        quanChung: 30, // quần chúng (hỗ trợ dân chúng)
        thoiCo: 40
    },
    historyPath: [],
    correctChoices: 0,
    // modify stats and clamp 0-100
    modify: function(changes) {
        for (let key in changes) {
            if (this.stats.hasOwnProperty(key)) {
                this.stats[key] += changes[key];
                if (this.stats[key] > 100) this.stats[key] = 100;
                if (this.stats[key] < 0) this.stats[key] = 0;
            }
        }
    },
    addDecision: function(chapter, choice, isCorrect) {
        this.historyPath.push({chapter, choice});
        if (isCorrect) this.correctChoices++;
    },
    computeLeaderScore: function() {
        const s = this.stats;
        // higher quần chúng support and timing are beneficial
        return s.longDan*0.3 + s.lucLuong*0.3 + s.quanChung*0.2 + s.thoiCo*0.2;
    },
    computeSimilarity: function() {
        // normalize by number of chapters (6)
        return (this.correctChoices / 6) * 100;
    },
    reset: function() {
        this.stats = { longDan:50, lucLuong:50, quanChung:30, thoiCo:40 };
        this.historyPath = [];
        this.correctChoices = 0;
    }
};

export default GameState;