import{a as x}from"./chunk-IYMEYG2N.js";import{a as _}from"./chunk-X2RTUZEU.js";import"./chunk-W6AJZAGH.js";import"./chunk-W7CONZIZ.js";import{c as d,d as w,e as g}from"./chunk-HLYRQ3WR.js";var h=d(w());var m={title:"Field Goal: Five-kick challenge",classIds:["BrickX"],renderer:"https://makecode.microbit.org/",extension:"nezhaV2=github:elecfreaks/pxt-nezha2#v1.2.6",reference:{source:"The user-supplied six levels in this conversation; Field Goal.pdf pages 52\u201354 supply the original sprite and motor example.",changes:["Follow the supplied six-level sequence, including the second forever loop in Level 6.","Preserve score, attemp, move_delay, coordinates, timings, M1 direction and speed."],extensionSource:"https://github.com/elecfreaks/pxt-nezha2/blob/v1.2.6/main.ts"},stages:[{title:"Set up the memory boxes",concept:"Variables remember numbers for your game.",adds:"Create score, attemp and move_delay. Set their starting values in on start.",predict:"Will storing numbers light any LEDs?",steps:["In Variables, make score, attemp and move_delay. Keep the spelling attemp throughout.","Inside on start, set score to 0: no goals yet.","Set attemp to 5: five kicks. Set move_delay to 150: the wait between ball steps, in milliseconds."],run:"Run the program. In the simulator, inspect the variables; a blank LED screen is expected.",observe:["score starts at 0 and attemp at 5.","move_delay starts at 150 ms. No sprites exist yet."],question:"Which memory box will count your kicks?",code:`let score = 0
let attemp = 0
let move_delay = 0
score = 0
attemp = 5
move_delay = 150`},{title:"Put the ball and goal on screen",concept:"A sprite is one glowing dot. Coordinates decide its position.",adds:"Keep Level 1. Add two sprite variables in on start using Advanced \u2192 Game.",predict:"Where will dots at (0,2) and (2,2) appear?",steps:["Keep the three starting numbers from Level 1.","Create a variable named sprite. Set sprite to create sprite at x 0, y 2. This is the ball.","Create sprite2. Set sprite2 to create sprite at x 2, y 2. This is the goal. Add both below the number blocks in on start."],run:"Restart or download. Count rows and columns from 0, starting at the top-left corner.",observe:["Two dots sit on the middle row.","The ball is left of the goal. Neither moves yet."],question:"Why do both sprites use y = 2?",code:`let score = 0
let attemp = 0
let move_delay = 0
let sprite: game.LedSprite = null
let sprite2: game.LedSprite = null
score = 0
attemp = 5
move_delay = 150
sprite = game.createSprite(0, 2)
sprite2 = game.createSprite(2, 2)`},{title:"Make the ball bounce",concept:"A forever loop repeats movement with a pause between steps.",adds:"Keep on start. Add move by 1, edge bounce and pause move_delay inside forever.",predict:"What will happen at the right edge?",steps:["Add a forever loop. Keep all your on start blocks.","Inside forever, add sprite move by 1, then sprite if on edge, bounce.","Add pause (ms) and put the move_delay variable into its number slot. Keep this order."],run:"Restart. Watch several trips across the row. The target stays at (2,2).",observe:["The ball travels left and right.","A 150 ms pause spaces each step."],question:"What would a shorter pause change?",code:`let score = 0
let attemp = 0
let move_delay = 0
let sprite: game.LedSprite = null
let sprite2: game.LedSprite = null
score = 0
attemp = 5
move_delay = 150
sprite = game.createSprite(0, 2)
sprite2 = game.createSprite(2, 2)
basic.forever(function () {
    sprite.move(1)
    sprite.ifOnEdgeBounce()
    basic.pause(move_delay)
})`},{title:"Kick and trigger the Nezha motor",concept:"A condition checks whether the ball touches the goal when you press A.",adds:"Add Button A, an overlap if/else, feedback and the Nezha2 timed motor block.",predict:"Should M1 run if the dots do not overlap?",steps:["Add Nezha2 from Extensions: github:elecfreaks/pxt-nezha2#v1.2.6. Connect the kicker motor to M1.","Add on button A pressed from Input. Put an if ... then ... else block inside it.","In the condition, put is sprite touching sprite2.","Inside then: show icon \u2714, pause (ms) 1000, set M1 at 100% to run clockwise 1 second, then change score by 1.","Inside else: show icon \u2716. Keep the on start and forever blocks from Level 3."],run:"Run the program and try Button A both when the dots overlap and when they are apart.",observe:["An overlap selects the checkmark and M1 branch.","A miss selects the X branch without running M1."],question:"Which condition decides whether M1 runs?",code:`let score = 0
let attemp = 0
let move_delay = 0
let sprite: game.LedSprite = null
let sprite2: game.LedSprite = null
score = 0
attemp = 5
move_delay = 150
sprite = game.createSprite(0, 2)
sprite2 = game.createSprite(2, 2)
basic.forever(function () {
    sprite.move(1)
    sprite.ifOnEdgeBounce()
    basic.pause(move_delay)
})
input.onButtonPressed(Button.A, function () {
    if (sprite.isTouching(sprite2)) {
        basic.showIcon(IconNames.Yes)
        basic.pause(1000)
        nezhaV2.move(nezhaV2.MotorPostion.M1, 100, nezhaV2.MovementDirection.CW, 1, nezhaV2.SportsMode.Second)
        score += 1
    } else {
        basic.showIcon(IconNames.No)
    }
})`},{title:"Speed up and count attempts",concept:"Each Button A press uses one attempt. Goals shorten the movement pause.",adds:"Speed up after a goal, cap the speed, and subtract one attempt after either outcome.",predict:"Does a miss use up an attempt too?",steps:["Keep Level 4. Inside then, immediately after change score by 1, add change move_delay by -15.","Below that, add if move_delay < 50 then set move_delay to 50.","At the bottom of on button A pressed, outside the big if/else, add change attemp by -1. It runs after a hit or a miss."],run:"Restart and take five kicks. Inspect attemp and move_delay. The game-over display is added in Level 6.",observe:["Every Button A press reduces attemp by 1.","Only a goal reduces move_delay by 15 ms.","This level has no game-over check yet."],question:"After five goals, is the delay 75 or 50 ms?",note:"Five goals take 150 ms down to 75 ms. The 50 ms floor is a protective rule for a longer game; it is not reached in these five kicks.",code:`let score = 0
let attemp = 0
let move_delay = 0
let sprite: game.LedSprite = null
let sprite2: game.LedSprite = null
score = 0
attemp = 5
move_delay = 150
sprite = game.createSprite(0, 2)
sprite2 = game.createSprite(2, 2)
basic.forever(function () {
    sprite.move(1)
    sprite.ifOnEdgeBounce()
    basic.pause(move_delay)
})
input.onButtonPressed(Button.A, function () {
    if (sprite.isTouching(sprite2)) {
        basic.showIcon(IconNames.Yes)
        basic.pause(1000)
        nezhaV2.move(nezhaV2.MotorPostion.M1, 100, nezhaV2.MovementDirection.CW, 1, nezhaV2.SportsMode.Second)
        score += 1
        move_delay += -15
        if (move_delay < 50) {
            move_delay = 50
        }
    } else {
        basic.showIcon(IconNames.No)
    }
    attemp += -1
})`},{title:"Show game over and the score",concept:"A second forever loop checks the attempts remaining and displays the score.",adds:"Keep the earlier program. Add a second forever loop with if attemp \u2264 0.",predict:"Should the last kick count before the score appears?",steps:["Add a new forever loop. Keep the movement forever loop and Button A unchanged.","Inside the new forever, add if attemp \u2264 0 then.",'Inside then, add delete sprite, delete sprite2, show string "Game over", then show number score, in that order.'],run:"Restart and use five kicks. Watch the game-over message and final score. Reset the micro:bit to start again.",observe:["At attemp \u2264 0, the ending deletes both sprites.","The ending shows Game over, then the score.","The second forever repeats the ending while attemp \u2264 0."],question:"Why is the ending placed inside the attempts check?",code:`let score = 0
let attemp = 0
let move_delay = 0
let sprite: game.LedSprite = null
let sprite2: game.LedSprite = null
score = 0
attemp = 5
move_delay = 150
sprite = game.createSprite(0, 2)
sprite2 = game.createSprite(2, 2)
basic.forever(function () {
    sprite.move(1)
    sprite.ifOnEdgeBounce()
    basic.pause(move_delay)
})
input.onButtonPressed(Button.A, function () {
    if (sprite.isTouching(sprite2)) {
        basic.showIcon(IconNames.Yes)
        basic.pause(1000)
        nezhaV2.move(nezhaV2.MotorPostion.M1, 100, nezhaV2.MovementDirection.CW, 1, nezhaV2.SportsMode.Second)
        score += 1
        move_delay += -15
        if (move_delay < 50) {
            move_delay = 50
        }
    } else {
        basic.showIcon(IconNames.No)
    }
    attemp += -1
})
basic.forever(function () {
    if (attemp <= 0) {
        sprite.delete()
        sprite2.delete()
        basic.showString("Game over")
        basic.showNumber(score)
    }
})`}]};var e=d(g());function k(){let[o,y]=(0,h.useState)(0),[s,r]=(0,h.useState)(1),[i,b]=(0,h.useState)("start"),n=Math.floor(o/2),p=o%2===1,a=m.stages[n],f=m.stages.length*2-1,v=`assets/field-goal-code/${i}-${n+1}.png`,c=t=>{let l=Math.max(0,Math.min(f,t));y(l),b(l<4?"start":l<6?"forever":l<10?"button":"ending"),r(1)};return(0,e.jsxs)("section",{className:"fg-coding","aria-label":"Field Goal coding",tabIndex:0,onKeyDown:t=>{t.target===t.currentTarget&&(t.key==="ArrowLeft"&&(t.preventDefault(),c(o-1)),t.key==="ArrowRight"&&(t.preventDefault(),c(o+1)))},children:[(0,e.jsxs)("header",{className:"fg-coding__header",children:[(0,e.jsxs)("span",{children:["FIELD GOAL \xB7 LEVEL ",n+1," OF ",m.stages.length]}),(0,e.jsx)("span",{className:"fg-coding__badge",children:p?"Compare your code":"Try it first"})]}),(0,e.jsx)("h2",{children:a.title}),p?(0,e.jsxs)(e.Fragment,{children:[(0,e.jsxs)("div",{className:"fg-coding__tools",children:[(0,e.jsx)("p",{children:"Keep every stack. Choose one to inspect, or see the full program."}),(0,e.jsxs)("div",{role:"group","aria-label":"Block image size",children:[(0,e.jsx)("button",{onClick:()=>r(t=>Math.max(.5,t-.25)),disabled:s<=.5,"aria-label":"Make blocks smaller",children:"\u2212"}),(0,e.jsx)("button",{onClick:()=>r(1),"aria-label":"Fit blocks to panel",children:s===1?"Fit":`${Math.round(s*100)}%`}),(0,e.jsx)("button",{onClick:()=>r(t=>Math.min(2,t+.25)),disabled:s>=2,"aria-label":"Make blocks larger",children:"+"}),(0,e.jsx)("a",{href:v,target:"_blank",rel:"noreferrer",children:"Open image \u2197"})]})]}),(0,e.jsx)("div",{className:"fg-coding__stacks",role:"group","aria-label":"Program stacks",children:["start",...n>=2?["forever"]:[],...n>=3?["button"]:[],...n===5?["ending"]:[],"full"].map(t=>(0,e.jsx)("button",{"aria-pressed":i===t,onClick:()=>{b(t),r(1)},children:t==="start"?"on start":t==="button"?"Button A":t==="forever"?"Movement forever":t==="ending"?"Game over forever":"Full program"},t))}),(0,e.jsx)("div",{className:"fg-coding__blocks",tabIndex:0,role:"region","aria-label":`Level ${n+1} MakeCode ${i==="full"?"complete program":i+" stack"}`,children:(0,e.jsx)("div",{className:"fg-coding__image-surface",style:{width:`${s*100}%`,height:`${s*100}%`},children:(0,e.jsx)("img",{src:v,alt:`Level ${n+1}: ${a.title}. ${i==="full"?"Complete cumulative program":`Complete ${i} stack; retain the other stacks`} rendered by Microsoft MakeCode${n>=3?" with the Nezha2 timed M1 motor block":""}.`,draggable:!1})})},`${o}-${i}`),(0,e.jsxs)("p",{className:"fg-coding__explain",children:[(0,e.jsx)("strong",{children:"Explain:"})," ",a.question]})]}):(0,e.jsxs)("div",{className:"fg-coding__instructions",tabIndex:0,role:"region","aria-label":`Level ${n+1} instructions`,children:[(0,e.jsxs)("p",{className:"fg-coding__goal",children:[(0,e.jsx)("strong",{children:"Your goal"}),a.concept]}),(0,e.jsxs)("div",{className:"fg-coding__predict",children:[(0,e.jsx)("strong",{children:"Predict before you build"}),(0,e.jsx)("p",{children:a.predict})]}),(0,e.jsx)("h3",{children:"Build it yourself"}),(0,e.jsx)("ol",{children:a.steps.map(t=>(0,e.jsx)("li",{children:t},t))}),(0,e.jsxs)("div",{className:"fg-coding__checkpoint",children:[(0,e.jsx)("strong",{children:"Run & observe"}),(0,e.jsx)("p",{children:a.run}),(0,e.jsx)("ul",{children:a.observe.map(t=>(0,e.jsx)("li",{children:t},t))})]}),"note"in a&&(0,e.jsx)("p",{className:"fg-coding__note",children:a.note}),(0,e.jsx)("p",{className:"fg-coding__hint",children:"Try your idea in MakeCode first. The next page reveals the code."})]},o),(0,e.jsxs)("nav",{className:"fg-coding__navigation","aria-label":"Coding pages",children:[(0,e.jsx)("button",{onClick:()=>c(o-1),disabled:o===0,children:"\u2190 Previous"}),(0,e.jsxs)("span",{role:"status","aria-live":"polite",children:["Page ",o+1," / ",f+1," \xB7 ",p?"Code":"Instructions"]}),(0,e.jsx)("button",{onClick:()=>c(o+1),disabled:o===f,children:p?"Next level \u2192":"Reveal code \u2192"})]})]})}var u=d(g()),z=o=>(0,u.jsx)(x,{content:_,...o,codingStage:()=>(0,u.jsx)(k,{})}),P=z;export{z as FieldGoalLesson,P as default};
