import Scene1930 from './Scene1930.js';
import Scene1931 from './Scene1931.js';
import Scene1932 from './Scene1932.js';
import Scene1936 from './Scene1936.js';
import Scene1941 from './Scene1941.js';
import Scene1945 from './Scene1945.js';
import EndingScene from './EndingScene.js';

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    physics: {
        default: 'arcade',
    },
    pixelArt: true,
    scene: [
        Scene1930,
        Scene1931,
        Scene1932,
        Scene1936,
        Scene1941,
        Scene1945,
        EndingScene
    ]
};

window.onload = function() {
    const game = new Phaser.Game(config);
};