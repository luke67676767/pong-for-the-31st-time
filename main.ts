input.onButtonPressed(Button.A, function () {
    Paddle_1.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.B, function () {
    Paddle_1.change(LedSpriteProperty.X, 1)
})
let Paddle_1: game.LedSprite = null
let Ball = game.createSprite(2, 0)
Paddle_1 = game.createSprite(2, 4)
game.setLife(1)
game.setScore(0)
let Speed = 500
basic.forever(function () {
    let Life = 0
    if (Ball.get(LedSpriteProperty.Y) == 4) {
        if (Ball.isTouching(Paddle_1)) {
            Ball.change(LedSpriteProperty.Y, -3)
            Ball.change(LedSpriteProperty.X, randint(-2, 2))
            game.addScore(1)
        } else {
            game.removeLife(1)
        }
    }
    if (game.score() == 30) {
        game.addLife(1)
    }
    if (game.score() > 15) {
        Speed += randint(100, -100)
    }
    if (Life > 30) {
        Speed += -250
    }
    basic.pause(Speed)
    Ball.change(LedSpriteProperty.Y, 1)
})
