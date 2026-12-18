namespace SpriteKind {
    export const 엘베 = SpriteKind.create()
    export const Done = SpriteKind.create()
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (캐릭터.isHittingTile(CollisionDirection.Bottom)) {
        캐릭터.vy = -200
    }
})
info.onCountdownEnd(function () {
    game.gameOver(false)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile`, function (sprite, location) {
    info.startCountdown(5)
    캐릭터.vy = -300
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Done, function (sprite, otherSprite) {
    game.gameOver(true)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`coral4`, function (sprite, location) {
    game.gameOver(false)
})
let 캐릭터: Sprite = null
캐릭터 = sprites.create(img`
    ........................
    ........................
    ........................
    ...........ccc..........
    ...........cccc.........
    .......ccc..ccccccc.....
    .......cccccc555555cc...
    ........ccb5555555555c..
    .....cc..b555555555555c.
    .....cccb55555bcc555555c
    ......cb555555555c55d55c
    ......b5555555555555555c
    ...cc.b555dd5555bb1bbbc.
    ....ccd55ddddd55bbb335c.
    ...ccbddddddddd5bb3335c.
    .ccccdddddddddd55b3335c.
    cdcccdddddb55bbd553335c.
    cddbddddddb555bb55555c..
    cddddddddddb5555bbccc...
    ccddddddbd55bb55cbc.....
    .ccddddbbbdd55ccbdc.....
    ...ccbbbcbddddccdddc....
    .....ccccdd555dccccc....
    ........cccccccc........
    `, SpriteKind.Player)
let 타일 = sprites.create(img`
    . . . . . . . b b . . . . . . . 
    . . . . . . b d d b . . . . . . 
    . . . . . b d 5 5 d b . . . . . 
    . . . . b b 5 5 5 5 b b . . . . 
    . . . . b 5 5 5 5 5 5 b . . . . 
    b b b b b 5 5 5 5 1 1 d b b b b 
    b 5 5 5 5 5 5 5 5 1 1 1 5 5 5 b 
    b d d 5 5 5 5 5 5 1 1 1 5 d d b 
    . b d d 5 5 5 5 5 5 5 5 d d b . 
    . . b b 5 5 5 5 5 5 5 5 b b . . 
    . . c b 5 5 5 5 5 5 5 5 b c . . 
    . . c 5 5 5 5 d d 5 5 5 5 c . . 
    . . c 5 5 d b b b b d 5 5 c . . 
    . . c 5 d b c c c c b d 5 c . . 
    . . c c c c . . . . c c c c . . 
    . . . . . . . . . . . . . . . . 
    `, SpriteKind.Done)
캐릭터.ay = 400
controller.moveSprite(캐릭터, 100, 0)
scene.cameraFollowSprite(캐릭터)
scene.setBackgroundColor(1)
tiles.setCurrentTilemap(tilemap`수준5`)
tiles.placeOnTile(캐릭터, tiles.getTileLocation(0, 10))
tiles.placeOnTile(타일, tiles.getTileLocation(9, 0))
tiles.setTileAt(tiles.getTileLocation(6, 2), assets.tile`myTile`)
