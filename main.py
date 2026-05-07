# Sprites
@namespace
class SpriteKind:
    automovil = SpriteKind.create()
@namespace
class SpriteKind:
    Sfabrica = SpriteKind.create()
@namespace
class SpriteKind:
    flor = SpriteKind.create()

#Mensaje inicial
game.splash("Bienvenido a un planeta donde la contaminacion y el incorrecto uso de energias no renovables a causado un gran daño al planeta")

#Sistema de puntaje
if info.score() == 0:
    game.splash("Tengo que hacer algo para cambiar el planeta")
    game.splash("Recoge 20 baterias gastadas")

#Nivel 1
tiles.set_current_tilemap(tilemap("""Mapa"""))

#Esto sirve para generar la baterias
for i in range(30):
    bateria = sprites.create(assets.image("""Bateria"""), SpriteKind.food)
    tiles.place_on_random_tile(bateria, assets.tile("""piso pasto"""))

#Esto sirve para evitar que se generen dos baterias en un espacio
def doble_bateria(sprite, otherSprite):
    tiles.place_on_random_tile(otherSprite, assets.tile("""piso pasto"""))
sprites.on_overlap(SpriteKind.food, SpriteKind.food, doble_bateria)

#Para recolectar la bateria
def destruir_bateria(jugador, bateria): 
    print("destui bateria")
    info.change_score_by(1)
    sprites.destroy(bateria)
    chequear_score()
sprites.on_overlap(SpriteKind.player, SpriteKind.food, destruir_bateria)

#Los niveles 1,2 y Final
def chequear_score():
    if info.score() == 20:
        game.splash("Esto esta mejorando un poco")
        tiles.set_current_tilemap(tilemap("""mapa_puente"""))
        game.splash("Ayuda a limpiar la ciudad")
        game.splash("Cambia los autos por eléctricos")
        sprites.destroy_all_sprites_of_kind(SpriteKind.food)
        for i in range(50):
            bateria = sprites.create(assets.image("""Bateria"""), SpriteKind.food)
            tiles.place_on_random_tile(bateria, assets.tile("""piso pasto"""))
        for i in range(40):
            auto = sprites.create(assets.image("""Auto"""), SpriteKind.automovil)
            tiles.place_on_random_tile(auto, assets.tile("""piso pasto"""))

    if info.score() >= 100 and info.score() <= 105:
        info.change_score_by(5)
        game.splash("Tengo que limpiar el rio")
        game.splash("Cierra las fabricas de petroleo que contaminan el rio")
        tiles.set_current_tilemap(tilemap("""mapa_fabrica"""))
        sprites.destroy_all_sprites_of_kind(SpriteKind.food)
        sprites.destroy_all_sprites_of_kind(SpriteKind.automovil)
        for i in range(1):
            fabrica = sprites.create(assets.image("""fabrica"""), SpriteKind.Sfabrica)
            tiles.place_on_random_tile(fabrica, assets.tile("""spawn fabrica"""))

    if info.score() >= 1000:
        tiles.set_current_tilemap(tilemap("""mapa_limpio"""))
        game.splash("Logre limpiar mi hogar")
        game.splash("Pero es momento de que ahora tu hagas algo por cambiar el tuyo")
        info.start_countdown(30)
        for i in range(100):
            flores = sprites.create(assets.image("""flores"""), SpriteKind.flor)
            tiles.place_on_random_tile(flores, assets.tile("""piso pasto"""))
        def on_countdown_end():
            game.game_over(True)
            game.set_game_over_effect(True, effects.confetti)
            game.set_game_over_message(True, "¡Salvaste el planeta!")
        info.on_countdown_end(on_countdown_end)
        
#Distribucion de los sprites de autos
def destruir_auto(jugador, auto):
    info.change_score_by(5)
    sprites.destroy(auto)
    chequear_score()
sprites.on_overlap(SpriteKind.player, SpriteKind.automovil, destruir_auto)

#Evitar que se sobrepongan los autos
def doble_auto(sprite, otherSprite):
    tiles.place_on_random_tile(otherSprite, assets.tile("""piso pasto"""))
sprites.on_overlap(SpriteKind.automovil, SpriteKind.automovil, doble_auto)

#Evitar que se sobrepongan los autos y baterias
def doble_bateria_auto(bateria, auto):
    tiles.place_on_random_tile(bateria, assets.tile("""piso pasto"""))
sprites.on_overlap(SpriteKind.food, SpriteKind.automovil, doble_bateria_auto)

#Sprite de la fabrica
def destruir_fabrica(jugador, fabrica):
    info.change_score_by(1000)
    sprites.destroy(fabrica)
    chequear_score()
sprites.on_overlap(SpriteKind.player, SpriteKind.Sfabrica, destruir_fabrica)

#Jugador y movimiento
hero = sprites.create(img("""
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
"""), SpriteKind.player)
animation.run_image_animation(hero, assets.animation("""heroWalkRight"""), 500, True)
hero.set_position(30,30)
controller.move_sprite(hero)
scene.camera_follow_sprite(hero)

#Animacion 
def btn_derecha():
    animation.run_image_animation(hero, assets.animation("""heroWalkRight"""), 200, True)
controller.right.on_event(ControllerButtonEvent.PRESSED, btn_derecha)
def btn_izquierda():
    animation.run_image_animation(hero, assets.animation("""heroWalkLeft"""), 200, True)
controller.left.on_event(ControllerButtonEvent.PRESSED, btn_izquierda)
def btn_up():
    animation.run_image_animation(hero, assets.animation("""heroWalkUp"""), 200, True)
controller.up.on_event(ControllerButtonEvent.PRESSED, btn_up)
def btn_down():
    animation.run_image_animation(hero, assets.animation("""heroWalkDown"""), 200, True)
controller.down.on_event(ControllerButtonEvent.PRESSED, btn_down)