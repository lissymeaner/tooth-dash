// VARIABLES
//#region

// (137 and StriplingWarrior, 2016)
/** Returns the ordered list element nested inside the `.leaderboard` element. */
const lboardOl = document.querySelector('.leaderboard ol');

/** The items from localStorage, via the `key()` and `getItem()` methods. */
let items = [];

/** The animation frame for the `player`. */
let playerAnimationFrame = 0;

// Player positions

/** The integer variable `playerTop` temporarily stores the desired value of the `[top]` CSS property for the `player` element. */
let playerTop = 0;

/** The integer variable `playerLeft` temporarily stsores the desired value of the `[left]` CSS property for the `player` element. */
let playerLeft = 0;

//#endregion


// CONSTANTS
//#region

/** Separator for the debug console. */
const separator = '~'.repeat(50);

/** Minimum number of walls. */
const minNumberOfWalls = 10;

/** Minimum number of enemies. */
const minNumberOfEnemies = 3;
//#endregion


// Intervals
// These will be declared later.
//#region

/** The interval set for the `pointCheck()` function, via `setInterval()`. */
let pointCheckInterval = null;

/** The interval set for the `powerUpCheck()` function, via `setInterval()`. */
let powerUpCheckInterval = null;

/** The interval set for the `powerDownCheck()` function, via `setInterval()`. */
let powerDownCheckInterval = null;

/** The interval set for the `enemyCheck()` function, via `setInterval()`. */
let enemyCheckInterval = null;

/** The interval set for the `moveEnemy()` function, via `setInterval()`. */
let moveEnemyInterval = null;

let intervals = []; // empty array to fill with intervals
//#endregion

// Timers
// These will be declared later.
//#region

/** The timer set for the `removeLife()` function, via `setTimeout()`. */
let loseLifeTimer = null;

/** The timer set for the `powerUp()` function, via `setTimeout()`. */
let powerUpTimer = null;

/** The timer set for the `powerDown()` function, via `setTimeout()`. */
let powerDownTimer = null;
//#endregion

// Countdowns (in milliseconds)
//#region

/** The setTimeout duration for the `powerUp()` function. */
const powerUpTime = 20000;

/** The setTimeout duration for the `powerDown()` function. */
const powerDownTime = 20000;
//#endregion

// Audio
// (MDN Web Docs, 2023)
// 1. Audio variables

// 1.1. SFX

/** The audio element when a point is collected. */
let pointCollectedAudio = new Audio();

/** The audio element when a player moves around the maze. */
let playerAudio = new Audio();

/** The audio element when an enemy is near. */
let enemyAudio = new Audio();

/** The audio element when a player is hit or dies. */
let hitDeadAudio = new Audio();

/** The audio element when a player moves around the maze while powered up. */
let playerIsPoweredUpAudio = new Audio();

/** The audio element when a power-up is collected. */
let powerUpAudio = new Audio();

/** The audio element when a power-down is collected. */
let powerDownAudio = new Audio();

// 1.2. Music
/** The audio element for the background music. */
let musicAudio = new Audio();

// 2. Audio arrays
const sfxAudios = [pointCollectedAudio, playerAudio, enemyAudio, hitDeadAudio, playerIsPoweredUpAudio, powerUpAudio, powerDownAudio];

// 3. Audio library arrays
const sfxLib = [];
const musicLib = [];

// (Bos, 2017)
// 4. Fetching audio files from JSON libraries
//  and storing them in sfxLib and musicLib arrays.
fetch('assets\\audio\\sfxLibrary.json')
    .then(response => response.json())
    .then((sfx) => {
        sfxLib.push(...sfx)
        // console.log(separator); // DEBUG
        // console.log("sfxLib array from sfxLibrary.json:"); // DEBUG
        // console.log(sfxLib); // DEBUG
        sfxAudios.forEach((sfxAudio) => {
            sfxAudio.src = sfxLib[sfxAudios.indexOf(sfxAudio)].src;
        });
    },
    (error) => { console.error("Error:", error); }
    ).catch((error) => {
        console.error("Error:", error);
    });

fetch('assets\\audio\\musicLibrary.json')
    .then(response => response.json())
    .then((music) => {
        musicLib.push(...music)
        // console.log(separator); // DEBUG
        // console.log("musicLib array from musicLibrary.json:"); // DEBUG
        // console.log(musicLib); // DEBUG
        musicAudio.src = musicLib[0].src;
    },
    (error) => { console.error("Error:", error); }
    ).catch((error) => {
        console.error("Error:", error);
    });

/** The `<main>` element. */
const main = document.querySelector('main');

// Messages
const start = document.querySelector('.start');
const gameover = document.querySelector('.game-over');
const reset = document.querySelector('.reset');
const nextLevel = document.querySelector('.next-level');

// Settings controls

// 1. Settings buttons
const settings = document.querySelector('.settings');
const settingsBtn = document.querySelector('.settings-toggle');

// 2. Volume sliders
const sfxVolumeSlider = document.querySelector('#sfx-volume');
const musicVolumeSlider = document.querySelector('#music-volume');

// 3. Volume adjustment
let sfxVolume, musicVolume;

if (localStorage.getItem("sfxVolume") && localStorage.getItem("musicVolume")) {
    sfxVolume = parseFloat(localStorage.getItem("sfxVolume"));
    musicVolume = parseFloat(localStorage.getItem("musicVolume"));
} else {
    sfxVolume = 0.25;
    musicVolume = 0.35;
}

sfxVolumeSlider.value = sfxVolume;
musicVolumeSlider.value = musicVolume;


// 2. Custom music controls

// Radio buttons

/** Radio button element for choice of using URL for custom music. */
const customMusicUrlRadio = document.querySelector('#custom-music-radio');

/** Radio button element for choice of using `<input type="file">` for custom music. */
const customMusicFileRadio = document.querySelector('#custom-music-file-radio');


// Input elements

/** Input element for URL of custom music, activated by `customMusicUrlRadio`. */
const customMusicUrlInput = document.querySelector('#custom-music');

/** Input element for file of custom music, activated by `customMusicFileRadio`. */
const customMusicFileInput = document.querySelector('#custom-music-file');

// DEBUG
// console.log(`musicVolumeSlider value: ${musicVolumeSlider.value}`);
// console.log(`sfxVolumeSlider value: ${sfxVolumeSlider.value}`);


// Level and score displays

/** `levelDisplay` is expected to store the Level number resides inside a `<p>` element nested inside the `.level` element. */
const levelDisplay = document.querySelector('.level').lastElementChild;

/** `scoreDisplay` is expected to store the Score number resides inside a `<p>` element nested inside the `.score` element. */
const scoreDisplay = document.querySelector('.score').lastElementChild;


// Arrow keys

/** Left arrow button element for movement using mouse. */
const lbttn = document.querySelector('#lbttn');

/** Up arrow button element for movement using mouse. */
const ubttn = document.querySelector('#ubttn');

/** Right arrow button element for movement using mouse. */
const rbttn = document.querySelector('#rbttn');

/** Down arrow button element for movement using mouse. */
const dbttn = document.querySelector('#dbttn');


// Array buttons arrays

/** Array of arrow button elements. */
const arrBtns = [lbttn, ubttn, rbttn, dbttn];

/** Array of direction functions corresponding to each arrow button. */
const directionFunctions = [leftDirection, upDirection, rightDirection, downDirection];

/** A 2D array that maps the arrow button elements to their corresponding direction functions. */
const arrowBtnDirectionsMap2d = arrBtns.map(arrBtn => [arrBtn, directionFunctions[arrBtns.indexOf(arrBtn)]]);


// Arrow keys boolean

/** A Boolean variable to track if the `up` arrow or `w` key was pressed, or the up arrow button was clicked/tapped. */
let upPressed = false;

/** A Boolean variable to track if the `down` arrow or `s` key was pressed, or the down arrow button was clicked/tapped. */
let downPressed = false;

/** A Boolean variable to track if the `left` arrow or `a` key was pressed, or the left arrow button was clicked/tapped. */
let leftPressed = false;

/** A Boolean variable to track if the `right` arrow or `d` key was pressed, or the right arrow button was clicked/tapped. */
let rightPressed = false;

//////////////////////////////// Initialisation ////////////////////////////////
let started = false; // Game has not started yet
let level = 1; // Change level
let lives = 0; // Change lives
let score = 0; // Change the score
let playerSpeed, enemySpeed; // Change player's and enemies' speed
let isGameOver = false; // Game is not over yet

// Initialise speed variables
playerSpeed = enemySpeed = 3;

// DEBUG
console.log(`started value: ${started}`);
console.log(`level value: ${level}`);
console.log(`lives value: ${lives}`);
console.log(`score value: ${score}`);
console.log(`playerSpeed value: ${playerSpeed}`);
console.log(`enemySpeed value: ${enemySpeed}`);
console.log(`isGameOver value: ${isGameOver}`);
console.log(separator);

// (Bos, 2017)
// Initialise console with ASCII art
setTimeout(() => {
    console.clear();

    fetch('assets\\files\\ascii.json')
        .then(response => response.json())
        .then(asciiArt => {
            let asciiLogo = "";

            for (const line of asciiArt) {
                asciiLogo += line[0] + '\n';
            }

            console.log(asciiLogo, '                   All output starts below the squiggly line.', `\n               ${separator}`); // DEBUG
        });
}, 1000);

// Initialise level number (expected to be 1)
levelDisplay.innerHTML = level;

// Initialise score number (expected to be 0)
scoreDisplay.innerHTML = score;

/**
 * A 10x10 grid represented as a 2D string array,
 * where each entry represents a block in the maze.
 * 
 * Key: Player = `'P'`, Wall = `'*'`, Enemy = `'E'`, Point = `' '`,
 * Power-Up = `'U'`, Power-Down = `'D'`
*/
// Initialise maze as an array
let maze = [
    ['*', '*', '*', '*', '*', '*', '*', '*', '*', '*'],
    ['*', 'P', ' ', '*', ' ', ' ', ' ', ' ', 'E', '*'],
    ['*', ' ', ' ', ' ', ' ', ' ', ' ', '*', '*', '*'],
    ['*', ' ', ' ', ' ', ' ', ' ', ' ', ' ', ' ', '*'],
    ['*', ' ', '*', '*', ' ', ' ', ' ', ' ', ' ', '*'],
    ['*', ' ', ' ', ' ', ' ', ' ', ' ', '*', '*', '*'],
    ['*', ' ', ' ', '*', ' ', 'E', ' ', ' ', ' ', '*'],
    ['*', ' ', ' ', ' ', ' ', ' ', ' ', '*', ' ', '*'],
    ['*', 'E', '*', ' ', ' ', ' ', ' ', ' ', ' ', '*'],
    ['*', '*', '*', '*', '*', '*', '*', '*', '*', '*']
];

// DEBUG:
// console.log(`levelDisplay.innerHTML value: ${levelDisplay.innerHTML}`);
// console.log(`scoreDisplay.innerHTML value: ${scoreDisplay.innerHTML}`);
// console.table(maze);


// Maze block functions

/** A function that generates a random integer number from 0 to (the maximum value minus 1).
 * @param {*} max The maximum numeric value to randomise a value up to.
 */
function randomIntegerGenerator(max) {
    let number = Math.floor(Math.random() * max);
    // DEBUG:
    // console.log(separator);
    // console.log(`Random number (0-${max-1}): ${number}`);
    return number;
}

// RANDOMISED NUMBERS
// 1. Randomised numbers from randomIntegerGenerator(max)
let row = (randomIntegerGenerator(maze.length) != 0) ? randomIntegerGenerator(maze.length) : 1;
let column = (randomIntegerGenerator(maze[row].length) != 0) ? randomIntegerGenerator(maze[row].length) : 1;

// 2. Random power determiner
/** A randomised single binary digit that determines whether if
 * the power to be added (via `addPower()`) should be a
 * power-up (`0`) or a power-down (`1`).
 */
let randomPowerDeterminer = Math.round(Math.random());

// Maze block manipulation functions

/** Adds an enemy to a random empty block in the maze. */
function addEnemy() {
    // debugger; // DEBUG

    // Generates random row and column numbers for the new enemy block.
    row = (randomIntegerGenerator(maze.length) != 0) ? randomIntegerGenerator(maze.length) : 1;
    column = (randomIntegerGenerator(maze[row].length) != 0) ? randomIntegerGenerator(maze[row].length) : 1;

    // Checks if the block at the generated row and column numbers is empty and not adjacent to the player.
    if (maze[row][column] == ' ' &&
        maze[row][column - 1] != 'P' &&
        maze[row - 1][column] != 'P' &&
        maze[row - 1][column - 1] != 'P'
    ) {
        maze[row][column] = 'E';
    }
    else { addEnemy(); } // Calls the function again if conditions are not met
}

/** Adds a wall to a random empty block in the maze. */
function addWall() {
    // debugger; // DEBUG

    // Generates random row and column numbers for the new wall block.
    row = (randomIntegerGenerator(maze.length) != 0) ? randomIntegerGenerator(maze.length) : 1;
    column = (randomIntegerGenerator(maze[row].length) != 0) ? randomIntegerGenerator(maze[row].length) : 1;

    // Checks if the block at the generated row and column numbers is empty and not adjacent to the player.
    if (maze[row][column] == ' ' &&
        maze[row - 1][column] != 'P' &&
        maze[row][column - 1] != 'P' &&
        maze[row - 1][column - 1] != 'P'

    ) {
        maze[row][column] = '*';
    }
    else { addWall(); } // Calls the function again if conditions are not met
}

/** Adds a power-up or power-down to a random empty block in the maze. */
function addPower() {
    // debugger; // DEBUG

    // Generates random row and column numbers for the new power block.
    row = (randomIntegerGenerator(maze.length) != 0) ? randomIntegerGenerator(maze.length) : 1;
    column = (randomIntegerGenerator(maze[row].length) != 0) ? randomIntegerGenerator(maze[row].length) : 1;

    // Generates a random number to determine whether the power
    // to be added is a power-up or power-down.
    randomPowerDeterminer = Math.round(Math.random());

    // Checks if the block at the generated row and column numbers is empty.
    if (maze[row][column] == ' ') {
        if (randomPowerDeterminer == 0) {
            maze[row][column] = 'U';
        } else {
            maze[row][column] = 'D';
        }
    }
    else { addPower(); } // Calls the function again if conditions are not met
}


// Maze GUI manipulation functions

function clearMaze() {
    // debugger; // DEBUG
    for (i = 1; i < maze.length - 1; i++) {
        for (j = 1; j < maze[i].length - 1; j++) {
            if (i == 0 || i == (maze.length - 1)) {
                maze[i][j] = '*';
            }
            else if (j == 0 || j == (maze[i].length - 1)) {
                maze[i][j] = '*';
            }
            else if (i == 1 && j == 1) {
                maze[i][j] = 'P';
            }
            else {
                maze[i][j] = ' ';
            }
        }
    }
}

/** Populates the maze blocks with the corresponding classes, depending on their symbol. */
function populateMaze() {
    // For each row,
    maze.forEach((y) => {
        // For each entry in the accessed row,
        y.forEach((x) => {
            let block = document.createElement('div'); // Creates a div tag
            block.classList = 'block'; // Adds the block classList.

            switch (x) {
                case '*':
                    block.classList.add('wall', 'solid');
                    break;
                case 'P':
                    block.id = 'player';
                    break;
                case 'E':
                    block.classList.add('enemy');
                    break;
                case 'U':
                    block.classList.add('power-up');
                    break;
                case 'D':
                    block.classList.add('power-down');
                    break;
                default:
                    block.classList.add('point');
            }
            main.appendChild(block);
        });
    });
}

// DEBUG LOOPS FOR 'add...' FUNCTIONS
for (i = 0; i < 4; i++) {
    addPower();
}

// for (i = 0; i < 3; i++) {
//     addEnemy();
// }

// for (i=0; i < 3; i++){
//     addWall();
// }

populateMaze(); // Initialise maze GUI

// (MDN Web Docs, 2026)
// Clone maze array for resetting game to Level 1.
/** A deep-copied version of the array for the `maze` from Level 1. */
const mazeFirstLevel = structuredClone(maze);


// Lives

/** An unordered list (`<ul>`) of `.lives`. */
const livesUl = document.querySelector('.lives ul');

/** Adds a life to the player. */
function addLife() {
    // debugger; // DEBUG

    // Increment the number of lives by 1.
    lives++;

    // Add a life element to the lives list display.
    const livesLi = document.createElement('li');
    livesUl.appendChild(livesLi);
}

/** Removes a life from the player. */
function removeLife() {
    // debugger; // DEBUG

    // Selects the first life element from the lives list display.
    const lostLi = document.querySelector('.lives ul li');

    // If there is at least 1 life left, ...
    if (lives > 0) {
        // ... remove a life, ... 
        lives--;

        // ... and update the display.
        livesUl.removeChild(lostLi);

        // DEBUG
        // console.log(separator);
        // console.log(`Number of lives left: ${lives}`);
    }
}

// Initialise lives.
for (i = 0; i < 3; i++) {
    addLife();
}


// General movement
//#region

/** Enables movement for both player and enemies. */
function enableMovement() {
    moveEnemy(); // Moves enemies


    // Add event listeners
    // console.log(separator); // DEBUG

    // 1. Adds event listeners for key presses and releases.
    document.addEventListener('keydown', keyDown);
    // console.log(`\'keydown\' event has been added.`); // DEBUG

    document.addEventListener('keyup', keyUp);
    // console.log(`\'keyup\' event has been added.`); // DEBUG


    // 2. Adds click event listeners to each arrow button element.
    arrowBtnDirectionsMap2d.forEach(arrowBtnDirectionsMap => {
        arrowBtnDirectionsMap[0].addEventListener('click', arrowBtnDirectionsMap[1]);
        // console.log(`The \'click\' event on an arrow ${arrowBtnDirectionsMap[0].nodeName} has been added. ${arrowBtnDirectionsMap[1].name}() can now be called.`); // DEBUG
    }
    );

    // console.log('All movement has been enabled.'); // DEBUG
}

/** Disables movement for both player and enemies. */
function disableMovement() {
    // Clears the enemy movement interval.
    if (moveEnemyInterval != null) {
        clearInterval(moveEnemyInterval);
        // console.log(separator); // DEBUG
        // console.log(`moveEnemyInterval value: ${moveEnemyInterval}`); // DEBUG
    }

    // Remove event listeners
    // 1. Removes event listeners for key presses and releases.
    document.removeEventListener('keydown', keyDown);
    // console.log(`\'keydown\' event has been removed.`); // DEBUG
    document.removeEventListener('keyup', keyUp);
    // console.log(`\'keyup\' event has been removed.`); // DEBUG

    // 2. Removes click event listeners from each arrow button element.
    arrowBtnDirectionsMap2d.forEach(arrowBtnDirectionsMap => {
        arrowBtnDirectionsMap[0].removeEventListener('click', arrowBtnDirectionsMap[1]);
        // console.log(`The \'click\' event on an arrow ${arrowBtnDirectionsMap[0].nodeName} has been removed. ${arrowBtnDirectionsMap[1].name}() will not be called.`); // DEBUG
    }
    );

    // console.log('All movement has been disabled.'); // DEBUG
}

/** Resets a character element back to its original position. */
function resetCharacter(charElement, charTop, charLeft) {
    // debugger; // DEBUG
    charTop = 0;
    charLeft = 0;

    charElement.style.top = charTop + 'px';
    charElement.style.left = charLeft + 'px';
}

// Controls
// Mouse and Key event handling functions

// Activated when the mouse is released.
// function mouseUp(event) {
//     // If an event happens where a button is released,
//     if (event.button === ubttn) {
//         // ... then track the key release using a boolean variable and set it to false.
//         upPressed = false;
//         // noDirection(); // DEBUG
//         // console.log(`upPressed value: ${upPressed}`); // DEBUG
//     }
//     else if (event.button === dbttn) {
//         downPressed = false;
//         // noDirection(); // DEBUG
//         // console.log(`downPressed value: ${downPressed}`); // DEBUG
//     }
//     else if (event.button === lbttn) {
//         leftPressed = false;
//         // noDirection(); // DEBUG
//         // console.log(`leftPressed value: ${leftPressed}`); // DEBUG
//     }
//     else if (event.button === rbttn) {
//         rightPressed = false;
//         // noDirection(); // DEBUG
//         // console.log(`rightPressed value: ${rightPressed}`); // DEBUG
//     }
// }

// Activated when a key is released.
function keyUp(event) {
    // If an event happens where a key is released,
    if (event.key === 'ArrowUp' || event.key === 'w') {
        // ... then track the key release using a boolean variable and set it to false.
        upPressed = false;
        // noDirection(); // DEBUG
        // console.log(separator); // DEBUG
        // console.log(`upPressed value: ${upPressed}`); // DEBUG
    }
    else if (event.key === 'ArrowDown' || event.key === 's') {
        downPressed = false;
        // noDirection(); // DEBUG
        // console.log(separator); // DEBUG
        // console.log(`downPressed value: ${downPressed}`); // DEBUG
    }
    else if (event.key === 'ArrowLeft' || event.key === 'a') {
        leftPressed = false;
        // noDirection(); // DEBUG
        // console.log(separator); // DEBUG
        // console.log(`leftPressed value: ${leftPressed}`); // DEBUG
    }
    else if (event.key === 'ArrowRight' || event.key === 'd') {
        rightPressed = false;
        // noDirection(); // DEBUG
        // console.log(separator); // DEBUG
        // console.log(`rightPressed value: ${rightPressed}`); // DEBUG
    }
    // playerAudio.remove();
}

// (W3Schools, 2026)
// Activated when an element is clicked on.
function mouseDown(event) {
    // If an event happens where a button is pressed down,
    if (event.button === ubttn) {
        // ... then track the key press using a boolean variable and set it to true.
        upDirection();
        // console.log(separator); // DEBUG
        // console.log(`upPressed value: ${upPressed}`); // DEBUG
    }
    else if (event.button === dbttn) {
        downDirection();
        // console.log(separator); // DEBUG
        // console.log(`downPressed value: ${downPressed}`); // DEBUG
    }
    else if (event.button === lbttn) {
        leftDirection();
        // console.log(separator); // DEBUG
        // console.log(`leftPressed value: ${leftPressed}`); // DEBUG
    }
    else if (event.button === rbttn) {
        rightDirection();
        // console.log(separator); // DEBUG
        // console.log(`rightPressed value: ${rightPressed}`); // DEBUG
    }
}

// Activated when a key is pressed down.
function keyDown(event) {
    // If an event happens where a key is pressed,
    if (event.key === 'ArrowUp' || event.key === 'w') {
        // ... then track the key press using a boolean variable and set it to true.
        upDirection();
        // console.log(separator); // DEBUG
        // console.log(`upPressed value: ${upPressed}`); // DEBUG
    }
    else if (event.key === 'ArrowDown' || event.key === 's') {
        downDirection();
        // console.log(separator); // DEBUG
        // console.log(`downPressed value: ${downPressed}`); // DEBUG
    }
    else if (event.key === 'ArrowLeft' || event.key === 'a') {
        leftDirection();
        // console.log(separator); // DEBUG
        // console.log(`leftPressed value: ${leftPressed}`); // DEBUG
    }
    else if (event.key === 'ArrowRight' || event.key === 'd') {
        rightDirection();
        // console.log(separator); // DEBUG
        // console.log(`rightPressed value: ${rightPressed}`); // DEBUG
    }
}
//#endregion

// Player movement

// Direction functions
/** The `upDirection()` function declares the Boolean value
 * of the `upPressed` variable as `true`.
 * Other `...Pressed` variables are declared `false`.
*/
function upDirection() {
    if (!isPoweredUp) {
        loopAudio(playerAudio);
    } else {
        loopAudio(playerIsPoweredUpAudio);
    };
    upPressed = true; // Up direction is pressed.
    downPressed = false;
    leftPressed = false;
    rightPressed = false;
}

/** The `downDirection()` function declares the Boolean value
 * of the `downPressed` variable as `true`.
 * Other `...Pressed` variables are declared `false`.
*/
function downDirection() {
    if (!isPoweredUp) {
        loopAudio(playerAudio);
    } else {
        loopAudio(playerIsPoweredUpAudio);
    };
    upPressed = false;
    downPressed = true; // Down direction is pressed.
    leftPressed = false;
    rightPressed = false;
}

/** The `leftDirection()` function declares the Boolean value
 * of the `leftPressed` variable as `true`.
 * Other `...Pressed` variables are declared `false`.
*/
function leftDirection() {
    if (!isPoweredUp) {
        loopAudio(playerAudio);
    } else {
        loopAudio(playerIsPoweredUpAudio);
    }
    upPressed = false;
    downPressed = false;
    leftPressed = true; // Left direction is pressed.
    rightPressed = false;
}

/** The `rightDirection()` function declares the Boolean value
 * of the `rightPressed` variable as `true`.
 * Other `...Pressed` variables are declared `false`.
*/
function rightDirection() {
    if (!isPoweredUp) {
        loopAudio(playerAudio);
    } else {
        loopAudio(playerIsPoweredUpAudio);
    }
    upPressed = false;
    downPressed = false;
    leftPressed = false;
    rightPressed = true; // Right direction is pressed.
}

/** The `noDirection()` function declares the Boolean value
 * of all `...Pressed` variables `false`.
*/
function noDirection() {
    if (!isPoweredUp) {
        stopAudio(playerAudio);
    } else {
        stopAudio(playerIsPoweredUpAudio);
    }
    upPressed = false;
    downPressed = false;
    leftPressed = false;
    rightPressed = false;
}

// 'move...' functions
/** Function for player to move down. */
function moveDown(ppos) {
    // let playerPosition = player.getBoundingClientRect();
    let newBottom = ppos.bottom + 1;

    let btmL = document.elementFromPoint((ppos.left + 1), newBottom);
    let btmR = document.elementFromPoint((ppos.right - 1), newBottom);

    if ((!btmL.classList.contains('solid')) &&
        (!btmR.classList.contains('solid'))) {
        playerTop += playerSpeed;
        player.style.top = playerTop + 'px';
    }

    // Set class to down
    player.classList = 'down';
}

/** Function for player to move up. */
function moveUp(ppos) {
    // let playerPosition = player.getBoundingClientRect();
    let newTop = ppos.top - 1;

    let topL = document.elementFromPoint((ppos.left + 1), newTop);
    let topR = document.elementFromPoint((ppos.right - 1), newTop);

    if ((!topL.classList.contains('solid')) &&
        (!topR.classList.contains('solid'))) {
        playerTop -= playerSpeed;
        player.style.top = playerTop + 'px';
    }

    // Set class to up
    player.classList = 'up';
}

/** Function for player to move to the left. */
function moveLeft(ppos) {
    // let playerPosition = player.getBoundingClientRect();
    let newLeft = ppos.left - 1;

    let lftT = document.elementFromPoint(newLeft, (ppos.top + 1));
    let lftB = document.elementFromPoint(newLeft, (ppos.bottom - 1));

    if (!(lftT.classList.contains('solid')) &&
        (!lftB.classList.contains('solid'))) {
        playerLeft -= playerSpeed;
        player.style.left = playerLeft + 'px';
    }

    // Set class to left
    player.classList = 'left';
}

/** Function for player to move to the right. */
function moveRight(ppos) {
    // let playerPosition = player.getBoundingClientRect();
    let newRight = ppos.right + 1;

    let rgtT = document.elementFromPoint(newRight, (ppos.top + 1));
    let rgtB = document.elementFromPoint(newRight, (ppos.bottom - 1));

    if ((!rgtT.classList.contains('solid')) &&
        (!rgtB.classList.contains('solid'))) {
        playerLeft += playerSpeed;
        player.style.left = playerLeft + 'px';
    }

    // Set class to right
    player.classList = 'right';
}

/**
 * Function for player to move. Also includes functions for
 * checking if the player has hit a point or an enemy.
 */
function move() {
    let points = document.querySelectorAll('.point');
    let playerPosition = player.getBoundingClientRect();
    // If the score is less than 50 and the player hasn't touched an enemy yet ...
    if (points.length > 0 && started) {
        if (downPressed) {
            moveDown(playerPosition);
        }
        else if (upPressed) {
            moveUp(playerPosition);
        }
        else if (leftPressed) {
            moveLeft(playerPosition);
        }
        else if (rightPressed) {
            moveRight(playerPosition);
        }
        // Tells the browser the player wishes to perform
        // CSS animations on the character
        playerAnimationFrame = requestAnimationFrame(move);
    } else {
        // debugger; // DEBUG
        cancelAnimationFrame(playerAnimationFrame);
    }
}

// Points collision
/** Checks if the player has collided with a point. */
function pointCheck() {
    let playerPosition = player.getBoundingClientRect();

    let points = document.querySelectorAll('.point');
    // console.log(`Number of points: ${points.length}`); // DEBUG

    if (points.length > 0 && started) {
        for (let i = 0; i < points.length; i++) {
            let pos = points[i].getBoundingClientRect();

            if (
                (playerPosition.right > pos.left) &&
                (playerPosition.left < pos.right) &&
                (playerPosition.bottom > pos.top) &&
                (playerPosition.top < pos.bottom)
            ) {
                points[i].classList.remove('point');

                let pointCollectedAudio = new Audio(sfxLib[0].src);
                pointCollectedAudio.volume = sfxVolume;
                pointCollectedAudio.play();
                pointCollectedAudio.remove();

                score += 10;  // Increments the score to 10
                scoreDisplay.innerHTML = score;
            }
        }
    } else {
        // debugger; // DEBUG
        gameFinished();
        showNextLevelBtn();
    }
}

// Powers collision

// ASTERISK
let isPoweredUp = false;
let isPurple = false;

/** Powers up */
function powerUp() {
    // Reset isPoweredUp to false and set characters to default speed before applying the power-up,
    // to avoid any overlapping effects of multiple powers, in case the player is already powered up or powered down.
    stopAudio(powerUpAudio);
    isPoweredUp = false;
    playerSpeed = enemySpeed = 3;

    // Clear any indication of a power-down if the player is still powered down, including the timer.
    if (isPurple && powerDownTimer) {
        clearTimeout(powerDownTimer);
        stopLoopAudio(powerDownAudio);
        stopAudio(powerDownAudio);
        document.body.style.filter = "";
        document.body.classList.remove('purple');
        isPurple = false;
    }

    // Set the power-up status to true.
    if (!isPoweredUp) {
        isPoweredUp = true;
        playerSpeed *= 1.5;
        enemySpeed /= 3;
        powerUpAudio.play();
    } else { return; }

    // If the power-up timer is still running,
    // clear it before creating a new one.
    if (powerUpTimer) { clearTimeout(powerUpTimer); }

    powerUpTimer = setTimeout(() => {
        playerSpeed = enemySpeed = 3;
        isPoweredUp = false;
    }, powerUpTime);
}

/** Powers down */
function powerDown() {
    // Set to default speed before applying the power-up,
    // to avoid any overlapping effects of multiple powers,
    // in case the player is already powered up or powered down.
    playerSpeed = enemySpeed = 3;

    if (isPoweredUp || !isPurple) {

        // If the power-up timer is still running,
        // clear it before creating a new one.
        if (powerUpTimer) { clearTimeout(powerUpTimer); }

        // Set the power-up status to false.
        isPoweredUp = false;
    }

    // Set the power-down status to true.
    if (!isPurple) {
        document.body.style.filter = "brightness(.25) sepia(1) hue-rotate(248deg) saturate(5)";
        document.body.classList.add('purple');
        playerSpeed /= 3;
        enemySpeed *= 3;
        isPurple = true;
        loopAudio(powerDownAudio);
    } else { return; }

    // If the power-down timer is still running,
    // clear it before creating a new one.
    if (powerDownTimer) { clearTimeout(powerDownTimer); }

    powerDownTimer = setTimeout(() => {
        playerSpeed = enemySpeed = 3;
        document.body.style.filter = "";
        document.body.classList.remove('purple');
        isPurple = false;
        stopAudio(powerDownAudio);
        stopLoopAudio(powerDownAudio);
    }, powerDownTime);
}

/** Checks if the player has collided with a power-up. */
function powerUpCheck() {
    let playerPosition = player.getBoundingClientRect();

    let powerUps = document.querySelectorAll('.power-up');
    // console.log(powerUps.length); // DEBUG

    if (powerUps.length != 0) {
        for (let i = 0; i < powerUps.length; i++) {
            let pos = powerUps[i].getBoundingClientRect();

            if (
                (playerPosition.right > pos.left) &&
                (playerPosition.left < pos.right) &&
                (playerPosition.bottom > pos.top) &&
                (playerPosition.top < pos.bottom)
            ) {
                powerUps[i].classList.remove('power-up');

                // POWER UP MECHANIC
                powerUp();

                score += 20;  // Increments the score
                scoreDisplay.innerHTML = score;
            }
        }
    }
}

/** Checks if the player has collided with a power-down. */
function powerDownCheck() {
    let playerPosition = player.getBoundingClientRect();

    let powerDowns = document.querySelectorAll('.power-down');
    // console.log(powerDowns.length); // DEBUG

    if (powerDowns.length != 0) {
        for (let i = 0; i < powerDowns.length; i++) {
            let pos = powerDowns[i].getBoundingClientRect();

            if (
                (playerPosition.right > pos.left) &&
                (playerPosition.left < pos.right) &&
                (playerPosition.bottom > pos.top) &&
                (playerPosition.top < pos.bottom)
            ) {
                powerDowns[i].classList.remove('power-down');

                // POWER DOWN MECHANIC
                powerDown();

                score -= 30;  // Increments the score
                scoreDisplay.innerHTML = score;
            }
        }
    }
}

/** Enemies movement and collision. */
function moveEnemy() {
    let enemies = document.querySelectorAll('.enemy');
    let points = document.querySelectorAll('.point');
    if (points.length > 0 && started) {
        moveEnemyInterval = setInterval(() => {
            enemies.forEach(enemy => {
                moveEnemyInRandomDirection(enemy);
            });
        }, 10);
    }
}

/** Randomises directions for an `enemy` element using a vector. */
function moveEnemyInRandomDirection(enemy) {
    // If the element doesn't have a direction, create a random one, else set direction to the current travelling direction.
    let direction = 0;
    if (enemy.getAttribute("direction-moving")) {
        direction = enemy.getAttribute("direction-moving");
    } else {
        direction = randomIntegerGenerator(4);
        enemy.setAttribute("direction-moving", direction);
    }
    // Generate a vector based on integer direction.
    let vector = [
        [0, -(enemySpeed / 3)], // bottom
        [0, (enemySpeed / 3)], // top
        [-(enemySpeed / 3), 0], //left
        [(enemySpeed / 3), 0] // right
    ][direction];

    // Create a new bounding box by adding the vectors to the current box's position.
    const enemyPos = enemy.getBoundingClientRect();
    const newSideValues = {
        left: enemyPos.left + vector[0],
        right: enemyPos.right + vector[0],
        top: enemyPos.top + vector[1],
        bottom: enemyPos.bottom + vector[1]
    };

    // Get all the elements in the corners.
    let elementsAtPoints = [
        document.elementFromPoint(newSideValues.left, newSideValues.bottom),
        document.elementFromPoint(newSideValues.right, newSideValues.bottom),
        document.elementFromPoint(newSideValues.left, newSideValues.top),
        document.elementFromPoint(newSideValues.right, newSideValues.top)
    ];

    // Run through each element in the corners and if it's a wall, mark colliding with wall as true.
    let isCollidingWithWall = false;
    elementsAtPoints.forEach(element => {
        if (element && element.classList.contains('wall')) {
            isCollidingWithWall = true;
        }
    });

    //console.log(`isCollidingWithWall value: ${isCollidingWithWall}`); // DEBUG
    if (!isCollidingWithWall) {
        enemy.style.left = 1 * (Number(enemy.style.left.slice(0, -2)) + vector[0]) + 'px';
        enemy.style.top = 1 * (Number(enemy.style.top.slice(0, -2)) + vector[1]) + 'px';

        //console.log(`Random value of direction: ${direction}, vector ${vector} ${enemy.style.top} ${enemy.style.left}`); // DEBUG
    } else {
        enemy.setAttribute("direction-moving", randomIntegerGenerator(4));
    }
}

/** Checks if the player has collided with the enemy. */
function enemyCheck() {
    let enemies = document.querySelectorAll('.enemy');

    // console.log(enemies); // DEBUG
    // console.log(`Number of enemies: ${enemies.length}`); // DEBUG

    // console.log('Enemy check started.'); // DEBUG
    let playerPosition = player.getBoundingClientRect();

    enemies.forEach(enemy => {
        let pos = enemy.getBoundingClientRect();

        // If player touches an enemy,
        if (
            (playerPosition.right > pos.left) &&
            (playerPosition.left < pos.right) &&
            (playerPosition.bottom > pos.top) &&
            (playerPosition.top < pos.bottom)
        ) {
            // ...remove a life.
            removeLife();

            // If remaining lives is greater than zero,
            if (lives > 0) {
                // and the timer already exists,
                if (loseLifeTimer) {
                    // clear out the previous timer.
                    clearTimeout(loseLifeTimer);
                }

                // Play the hit animation by setting .hit class on player element, ...
                player.classList = 'hit';

                //... and reset the character positions by calling `resetCharacter()` function for each character, ...
                playerTop = playerLeft = 0;
                resetCharacter(player, playerTop, playerLeft);

                enemies.forEach(enemy => {
                    resetCharacter(enemy, enemy.style.top.slice(0, -2), enemy.style.left.slice(0, -2));
                });

                // ... then, disable all movement and sound effects.
                disableMovement();
                for (sfxAudio of sfxAudios) {
                    stopAudio(sfxAudio);
                    stopLoopAudio(sfxAudio);
                }

                // Clear any existing power timers.
                clearTimeout(powerUpTimer);
                clearTimeout(powerDownTimer);

                // Reset power-up and power-down states.

                // Power-up states
                isPoweredUp = false;

                // Power-down states
                isPurple = false;
                document.body.style.filter = "";
                document.body.classList = "";
                if (!powerDownAudio.paused) {
                    stopAudio(powerDownAudio);
                    stopLoopAudio(powerDownAudio);
                }

                // Reset speed of player and enemies to default values.
                playerSpeed = enemySpeed = 3;

                // Finally, set a timer to enable movement again after 1.5 seconds.
                loseLifeTimer = setTimeout(() => {
                    // debugger; // DEBUG
                    enableMovement();
                }, 1500);
            }
            else {
                gameOver();
            }
        }
    });
}

/** Resets the game level and stats. */
function resetGame() {
    // Initialise any variables to reset.
    let enemies = document.querySelectorAll('.enemy');

    // Program

    // debugger; // DEBUG IF YOU MUST.

    // If the player has no lives left, reset the score to 0.
    if (lives == 0) {
        score = 0;
        scoreDisplay.innerHTML = score;
    }

    // Restore player lives to 3.
    while (lives != 3) { addLife(); }

    // Reset player and enemy speeds to default values.
    playerSpeed = enemySpeed = 3;

    // Reset character positions, each to their respective original position.

    playerTop = playerLeft = 0;
    resetCharacter(player, playerTop, playerLeft);

    enemies.forEach(enemy => {
        resetCharacter(enemy, enemy.style.top.slice(0, -2), enemy.style.left.slice(0, -2));
    });

    // Reset power-up and power-down states.

    // Power-up states
    isPoweredUp = false;

    // Power-down states
    isPurple = false;
    document.body.style.filter = "";
    document.body.classList = "";
    if (!powerDownAudio.paused) {
        stopAudio(powerDownAudio);
        stopLoopAudio(powerDownAudio);
    }

    // Clear the maze array and the maze GUI.
    clearMaze();
    main.innerHTML = "";
}


// Level functions

/** Generates a random next level. */
function generateNextLevel() {
    // debugger; // DEBUG

    // Increment the level number by 1, and
    // display this new value on the level display.
    level += 1;
    levelDisplay.innerHTML = level;

    // Reset the game with the new level number, and ...
    resetGame();

    // ... generate a new maze with more walls ...
    for (i = 0; i < (minNumberOfWalls + ((level - 1) % 21)); i++) {
        addWall();
    }
    // ... and more enemies, ...
    for (i = 0; i < (minNumberOfEnemies + ((level - 1) % 4)); i++) {
        addEnemy();
    }
    // ... with the same amount of power-ups.
    for (i = 0; i < 4; i++) {
        addPower();
    }

    // Re-populate the maze.
    populateMaze();
}

/** Resets the game back to the first level. */
function resetToFirstLevel() {
    // debugger; // DEBUG

    // Reset the level number back to 1, and display this value on the level display.
    level = 1;
    levelDisplay.innerHTML = level;

    // Reset the game, ... 
    resetGame();
    maze = structuredClone(mazeFirstLevel); // ... reset the maze to the original from the first level, ...
    populateMaze(); // ... and re-populate the maze.
}

// (W3Schools, 2019)
/**
 * Loops an audio.
 * @param {*} audio The Audio instance to play and loop.
 * */
function loopAudio(audio) {
    audio.loop = true;
    audio.play();
}

/**
 * Stops the loop of an audio.
 * @param {*} audio The Audio instance to stop looping.
 */
function stopLoopAudio(audio) {
    audio.loop = false;
}

/**
 * Stops an audio.
 * @param {*} audio The Audio instance to stop.
 */
function stopAudio(audio) {
    audio.pause();
    audio.currentTime = 0;
}

/** Initialises the volume of audios as values stored by `...Volume` variables. */
function initialiseVolume() {
    // debugger; // DEBUG

    // For each SFX audio, set its volume to the value stored in sfxVolume.
    for (sfxAudio of sfxAudios) {
        sfxAudio.volume = sfxVolume;
    }

    // Set the music audio's volume to the value stored in musicVolume.
    musicAudio.volume = musicVolume;
}

/** Enables game functionality upon starting a level. */
function startGame() {
    // This is *extremely* important whenever the maze has been reset. 
    player = document.querySelector('#player');

    // Enable movement
    enableMovement();
    // Provide movement functions for the user.
    move();

    // Intervals
    pointCheckInterval = setInterval(pointCheck, 10);
    powerUpCheckInterval = setInterval(powerUpCheck, 10);
    powerDownCheckInterval = setInterval(powerDownCheck, 10);
    enemyCheckInterval = setInterval(enemyCheck, 10);
    intervals = [pointCheckInterval, powerUpCheckInterval, powerDownCheckInterval, enemyCheckInterval];

    // DEBUG
    // if (intervals.every(Boolean)){
    //     intervals.forEach(interval => {
    //         console.log(`Interval ${(intervals.indexOf(interval) + 1)} value: ${interval}`);
    //     });
    // }

    // Initialise volume and play music on repeat
    initialiseVolume();
    loopAudio(musicAudio);
}

// Debug functions
// Functions to use on the DevTools console.

/** Shows the start button as a flex div. */
function showStartBtn() { start.style.display = "flex"; }

/** Shows the game over button as a flex div. */
function showGameOverBtn() { gameover.style.display = "flex"; }

/** Shows the reset button as a flex div. */
function showResetBtn() { reset.style.display = "flex"; }

/** Shows the next level button as a flex div. */
function showNextLevelBtn() { nextLevel.style.display = "flex"; }

/** Hides the start button. */
function hideStartBtn() { start.style.display = "none"; }

/** Hides the game over button. */
function hideGameOverBtn() { gameover.style.display = "none"; }

/** Hides the reset button. */
function hideResetBtn() { reset.style.display = "none"; }

/** Hides the next level button. */
function hideNextLevelBtn() { nextLevel.style.display = "none"; }

/** Function for confirming the next level.
 * Sets the game to a new level.
 * Also displays the start button. */
function startNextLevel() {
    // debugger; // DEBUG
    hideNextLevelBtn();
    generateNextLevel();
    showStartBtn();
}

/** Function for starting the game.
 * Resets the game if the user has already played.
 * Enables the character to move. */
function startButtonOff() {
    // debugger; // DEBUG
    hideStartBtn();

    // If the game hasn't started, ...
    if (!started) {
        started = true; // ... started is now true, hence the game has started.
        startGame(); // Call the startGame function
    }
}

// Leaderboard stuff //

/** Adds a new rank to the leaderboard.
 * @param {string} name The name to pass in to identify the player on the leaderboard.
 * @param {*} highScore The highScore to pass in to add onto the leaderboard in an entry.
 */
function addToLeaderboard(name, highScore) {

    // Adds a list item to the leaderboard.
    const lboardLi = document.createElement('li');
    const text = document.createTextNode(`${name}.........${highScore}`);
    lboardLi.appendChild(text); // Nests the text node inside the list item.

    lboardOl.appendChild(lboardLi); // Nests the list item inside the leaderboard ol.
}

// DEBUG
// addToLeaderboard('Tina', 1000);
// addToLeaderboard('Jake', 500); 
// addToLeaderboard('Finn', 200);
// addToLeaderboard('Marceline', 2);

/** Gets the name from the prompt the user enters their desired string value. */
function getName() {
    const name = prompt('Enter your name:');
    return name ? name : "Player";
}

/** Save the player's name and score onto localStorage, and then the leaderboard. */
function saved(key, value) {
    localStorage.setItem(key, value);
    updateLeaderboard();
}

/** Makes the leaderboard. */
function makeLeaderboard() {
    items = []; // Prevents overloading the items array.

    // For every item in localStorage,
    for (let i = 0; i < localStorage.length; i++) {
        // retrieve its key and value.
        let key = localStorage.key(i);
        let value = localStorage.getItem(key);

        // Try to parse the value as a number.
        try {
            let valueAsNum = parseFloat(value);

            // If the value is an integer, then it is a score.
            // If the value is a score, then
            // push an object with the 'key' and 'value' values
            // stored inside 'name' and 'score' attributes.
            if (Number.isInteger(valueAsNum)) { items.push({ "name": key, "score": value }); }
        } catch (err) { // Handles any exceptions (e.g. when parsing fails).
            if (err.message.toLowerCase().includes("error")) {
                console.error("Error:", err.message);
            }
            else if (err.message.toLowerCase().includes("warning")) {
                console.warn("Warning:", err.message);
            }
        }
    }

    // debugger; // DEBUG
    // Sort items in descending order
    items.sort((items1, items2) => items2["score"] - items1["score"]);

    // DEBUG
    // console.log(separator);
    // console.log("All LocalStorage items:");
    // console.log(items);

    for (j in items) { if (j < 5) { addToLeaderboard(items[j].name, items[j].score); } }
}

/** Clears the leaderboard. */
function clearLeaderboard() {
    // debugger; // DEBUG
    lboardOl.innerHTML = ""; // Empties the leaderboard list.
}

/** Updates the leaderboard. */
function updateLeaderboard() {
    clearLeaderboard();
    makeLeaderboard();
}

makeLeaderboard(); // Initialise the leaderboard.

/** Stops the game functionality when a game has reached a particular point
(e.g. a level has been cleared). */
function gameFinished() {
    // DEBUG
    // debugger; 
    // console.log(`started value: ${started}`);

    // Clear all intervals.
    if (intervals.every(Boolean)) {
        intervals.forEach(interval => {
            // console.log(`Interval ${(intervals.indexOf(interval) + 1)} value ${interval} will be cleared.`); // DEBUG
            clearInterval(interval);
        });
    }

    // A game has finished...
    started = false; //... the opposite of 'started'.

    // console.log(`started NEW value: ${started}`); // DEBUG

    if (!started) { disableMovement(); } // If the game has not started, disable all movement.
}

/** The `gameOver()` function stops the game from progressing completely. */
function gameOver() {
    // DEBUG
    // debugger;
    // console.log(`isGameOver value: ${isGameOver}`);

    if (intervals.every(Boolean)) {
        intervals.forEach(interval => {
            // console.log(`Interval ${(intervals.indexOf(interval) + 1)} value ${interval} will be cleared.`); // DEBUG
            clearInterval(interval);
        });
    }

    // The game is over, hence it has finished...
    if (!isGameOver) {
        isGameOver = true;
        started = false; // ...the opposite of 'started'.

        // console.log(`isGameOver NEW value: ${isGameOver}`); // DEBUG
    } else { return; }

    // console.log(`isGameOver CURRENT value: ${isGameOver}`); // DEBUG again,

    disableMovement(); // then disable all movement.

    // Store the name from the prompt the user filled out
    const name = getName();

    // Save the name and score onto the leaderboard
    saved(name, score);

    // Play the .dead CSS animation
    player.classList = 'dead';

    // Show a 'game over' clickable message.
    showGameOverBtn();
}


// DEBUG all player positions
// console.log(playerPosition.top);
// console.log(playerPosition.right);
// console.log(playerPosition.bottom);
// console.log(playerPosition.left);

// BUTTON EVENT LISTENERS
//#region
start.addEventListener('click', () => {
    // debugger; // DEBUG
    startButtonOff();
});

gameover.addEventListener('click', () => {
    // debugger; // DEBUG
    hideGameOverBtn();
    showResetBtn();
});

reset.addEventListener('click', () => {
    // debugger; // DEBUG
    hideResetBtn();
    resetToFirstLevel();
    showStartBtn();
});

nextLevel.addEventListener('click', () => {
    // debugger; // DEBUG
    startNextLevel();
});
//#endregion

// SETTINGS FEATURE
//#region 
let isHelpVisible = false;
let isSettingsOpen = false;
let isMusicUrlEnabled = true;

let settingsSaveBtn = document.querySelector('.settings-save');
let settingsCloseBtn = document.querySelector('.settings-close');
let musicUrl = "";

const helpLink = document.querySelector('.help-link');
const helpGuide = document.querySelector('#help-guide');

/** Toggles the visibility of the settings modal. */
function toggleSettings() {
    // DEBUG
    // debugger;
    // console.log(separator);
    // console.log(`isSettingsOpen value: ${isSettingsOpen}`);

    // If the settings modal is not open, ...
    if (!isSettingsOpen) {
        // ...disable movement first then open it, ...
        disableMovement();
        settings.style.display = 'grid';
        isSettingsOpen = !isSettingsOpen;
    } else { // ... else, ...
        // ... close it and enable movement.
        settings.style.display = 'none';
        isSettingsOpen = !isSettingsOpen;
        enableMovement();
    }
}

// (MDN Web Docs, 2025)
/** Toggles the choice of music source (`URL` or `file`). */
function toggleMusicSource() {
    // DEBUG
    // debugger;
    // console.log(separator);
    // console.log(`customMusicUrlRadio.checked value: ${customMusicUrlRadio.checked}`); // DEBUG
    // console.log(`customMusicFileRadio.checked value: ${customMusicFileRadio.checked}`); // DEBUG
    // console.log(`isMusicUrlEnabled value: ${isMusicUrlEnabled}`);

    if (customMusicFileRadio.checked && isMusicUrlEnabled) {
        customMusicUrlInput.disabled = !customMusicUrlInput.disabled;
        customMusicFileInput.disabled = !customMusicFileInput.disabled;
        isMusicUrlEnabled = !isMusicUrlEnabled;
    } else if (customMusicUrlRadio.checked && !isMusicUrlEnabled) {
        customMusicUrlInput.disabled = !customMusicUrlInput.disabled;
        customMusicFileInput.disabled = !customMusicFileInput.disabled;
        isMusicUrlEnabled = !isMusicUrlEnabled;
    }

    // DEBUG
    // console.log(`customMusicUrlRadio.checked NEW value: ${customMusicUrlRadio.checked}`);
    // console.log(`customMusicFileRadio.checked NEW value: ${customMusicFileRadio.checked}`);
    // console.log(`isMusicUrlEnabled NEW value: ${isMusicUrlEnabled}`);
}

function toggleHelpGuide() {
    // DEBUG
    // debugger;
    // console.log(separator);
    // console.log(`isHelpVisible value: ${isHelpVisible}`);

    if (!isHelpVisible) {
        isHelpVisible = !isHelpVisible;
        helpLink.textContent = "Close help guide";
        helpGuide.style.display = "grid";
    } else {
        isHelpVisible = !isHelpVisible;
        helpLink.textContent = "Open help guide";
        helpGuide.style.display = "none";
    }
}

// (Methuselah and Yuvin, 2021)
function isValidAudioUrl(url) {
    return fetch(url, { method: 'HEAD', mode: 'no-cors' })
        .then(res => res.ok && res.headers.get('content-type').startsWith('audio'))
        .catch(err => console.log(err.message));
}

function changeMusic() {
    // set a music URL
    musicUrl = (isMusicUrlEnabled) ? customMusicUrlInput.value : URL.createObjectURL(customMusicFileInput.files[0]);
    // Validate URL as an audio URL
    musicAudio.src = (isValidAudioUrl(musicUrl)) ? musicUrl : musicAudio.src;
    musicAudio.load();
    if (started) { loopAudio(musicAudio); }
}

helpLink.addEventListener('click', toggleHelpGuide);

musicVolumeSlider.addEventListener('input', () => {
    musicVolume = musicVolumeSlider.value;
    localStorage.setItem("musicVolume", musicVolume); // Sets desired value inside localStorage
    // console.log(`musicVolume value: ${musicVolume}`); // DEBUG
    musicAudio.volume = musicVolume;
});

sfxVolumeSlider.addEventListener('input', () => {
    sfxVolume = sfxVolumeSlider.value;
    localStorage.setItem("sfxVolume", sfxVolume); // Sets desired value inside localStorage
    // console.log(`sfxVolume value: ${sfxVolume}`); // DEBUG

    // For each Audio object in the sfxAudios array,
    // set its volume to the volume chosen by the user.
    for (sfxAudio of sfxAudios) { sfxAudio.volume = sfxVolume; }
});

settingsBtn.addEventListener('click', toggleSettings);
settingsSaveBtn.addEventListener('click', changeMusic);
settingsCloseBtn.addEventListener('click', toggleSettings);
customMusicUrlRadio.addEventListener('change', toggleMusicSource);
customMusicFileRadio.addEventListener('change', toggleMusicSource);
//#endregion