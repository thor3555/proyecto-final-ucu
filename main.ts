let i: number;
let bateria: Sprite;
//  Sprites
namespace SpriteKind {
    export const automovil = SpriteKind.create()
}

namespace SpriteKind {
    export const Sfabrica = SpriteKind.create()
}

namespace SpriteKind {
    export const flor = SpriteKind.create()
}

// Mensaje inicial
game.splash("Bienvenido a un planeta donde la contaminacion y el incorrecto uso de energias no renovables a causado un gran daño al planeta")
// Sistema de puntaje
if (info.score() == 0) {
    game.splash("Tengo que hacer algo para cambiar el planeta")
    game.splash("Recoge 20 baterias gastadas")
}

// Nivel 1
tiles.setCurrentTilemap(tilemap`Mapa`)
// Esto sirve para generar la baterias
for (i = 0; i < 30; i++) {
    bateria = sprites.create(assets.image`Bateria`, SpriteKind.Food)
    tiles.placeOnRandomTile(bateria, assets.tile`piso pasto`)
}
// Esto sirve para evitar que se generen dos baterias en un espacio
sprites.onOverlap(SpriteKind.Food, SpriteKind.Food, function doble_bateria(sprite: Sprite, otherSprite: Sprite) {
    tiles.placeOnRandomTile(otherSprite, assets.tile`piso pasto`)
})
// Para recolectar la bateria
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function destruir_bateria(jugador: Sprite, bateria: Sprite) {
    console.log("destui bateria")
    info.changeScoreBy(1)
    sprites.destroy(bateria)
    chequear_score()
})
// Los niveles 1,2 y Final
function chequear_score() {
    let i: number;
    let bateria: Sprite;
    let auto: Sprite;
    let fabrica: Sprite;
    let flores: Sprite;
    if (info.score() == 20) {
        game.splash("Esto esta mejorando un poco")
        tiles.setCurrentTilemap(tilemap`mapa_puente`)
        game.splash("Ayuda a limpiar la ciudad")
        game.splash("Cambia los autos por eléctricos")
        sprites.destroyAllSpritesOfKind(SpriteKind.Food)
        for (i = 0; i < 50; i++) {
            bateria = sprites.create(assets.image`Bateria`, SpriteKind.Food)
            tiles.placeOnRandomTile(bateria, assets.tile`piso pasto`)
        }
        for (i = 0; i < 40; i++) {
            auto = sprites.create(assets.image`Auto`, SpriteKind.automovil)
            tiles.placeOnRandomTile(auto, assets.tile`piso pasto`)
        }
    }
    
    if (info.score() >= 100 && info.score() <= 105) {
        info.changeScoreBy(5)
        game.splash("Tengo que limpiar el rio")
        game.splash("Cierra las fabricas de petroleo que contaminan el rio")
        tiles.setCurrentTilemap(tilemap`mapa_fabrica`)
        sprites.destroyAllSpritesOfKind(SpriteKind.Food)
        sprites.destroyAllSpritesOfKind(SpriteKind.automovil)
        for (i = 0; i < 1; i++) {
            fabrica = sprites.create(assets.image`fabrica`, SpriteKind.Sfabrica)
            tiles.placeOnRandomTile(fabrica, assets.tile`spawn fabrica`)
        }
    }
    
    if (info.score() >= 1000) {
        tiles.setCurrentTilemap(tilemap`mapa_limpio`)
        game.splash("Logre limpiar mi hogar")
        game.splash("Pero es momento de que ahora tu hagas algo por cambiar el tuyo")
        info.startCountdown(30)
        for (i = 0; i < 100; i++) {
            flores = sprites.create(assets.image`flores`, SpriteKind.flor)
            tiles.placeOnRandomTile(flores, assets.tile`piso pasto`)
        }
        info.onCountdownEnd(function on_countdown_end() {
            game.gameOver(true)
            game.setGameOverEffect(true, effects.confetti)
            game.setGameOverMessage(true, "¡Salvaste el planeta!")
        })
    }
    
}

// Distribucion de los sprites de autos
sprites.onOverlap(SpriteKind.Player, SpriteKind.automovil, function destruir_auto(jugador: Sprite, auto: Sprite) {
    info.changeScoreBy(5)
    sprites.destroy(auto)
    chequear_score()
})
// Evitar que se sobrepongan los autos
sprites.onOverlap(SpriteKind.automovil, SpriteKind.automovil, function doble_auto(sprite: Sprite, otherSprite: Sprite) {
    tiles.placeOnRandomTile(otherSprite, assets.tile`piso pasto`)
})
// Evitar que se sobrepongan los autos y baterias
sprites.onOverlap(SpriteKind.Food, SpriteKind.automovil, function doble_bateria_auto(bateria: Sprite, auto: Sprite) {
    tiles.placeOnRandomTile(bateria, assets.tile`piso pasto`)
})
// Sprite de la fabrica
sprites.onOverlap(SpriteKind.Player, SpriteKind.Sfabrica, function destruir_fabrica(jugador: Sprite, fabrica: Sprite) {
    info.changeScoreBy(1000)
    sprites.destroy(fabrica)
    chequear_score()
})
// Jugador y movimiento
let hero = sprites.create(img`
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
. . . . . . . . . . . . . . . .
`, SpriteKind.Player)
animation.runImageAnimation(hero, assets.animation`heroWalkRight`, 500, true)
hero.setPosition(30, 30)
controller.moveSprite(hero)
scene.cameraFollowSprite(hero)
// Animacion 
controller.right.onEvent(ControllerButtonEvent.Pressed, function btn_derecha() {
    animation.runImageAnimation(hero, assets.animation`heroWalkRight`, 200, true)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function btn_izquierda() {
    animation.runImageAnimation(hero, assets.animation`heroWalkLeft`, 200, true)
})
controller.up.onEvent(ControllerButtonEvent.Pressed, function btn_up() {
    animation.runImageAnimation(hero, assets.animation`heroWalkUp`, 200, true)
})
controller.down.onEvent(ControllerButtonEvent.Pressed, function btn_down() {
    animation.runImageAnimation(hero, assets.animation`heroWalkDown`, 200, true)
})
