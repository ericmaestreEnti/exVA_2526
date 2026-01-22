import { LEVEL, STUDENT } from '../core/constants.js';
import { EVENTS } from '../core/events.js';

export class Student extends Phaser.Physics.Arcade.Sprite 
{
    /**
    * @param {Phaser.Scene} _scene   - escena en la que se instanciará
    * @param {number} _posX          - posición X del sprite
    * @param {number} _posY          - posición Y del sprite
    * @param {string} _texture       - key/spriteTag del spritesheet/atlas
    */
    constructor(_scene,_posX,_posY,_texture)
    { //instanciar el objeto
        
        //Cargo sonidos
        this.dashSound = this.scene.sound.add('snd_dash', Phaser.Sound.BaseSound);
        this.jumpSound = this.scene.sound.add('snd_jump', Phaser.Sound.BaseSound);
        this.groundedSound = this.scene.sound.add('snd_grounded', Phaser.Sound.BaseSound);
        this.deathSound = this.scene.sound.add('snd_death', Phaser.Sound.BaseSound);
        this.walkSound = this.scene.sound.add('snd_walk', Phaser.Sound.BaseSound);
        this.climbSound = this.scene.sound.add('snd_climb', Phaser.Sound.BaseSound);
        this.closeDoorSound = this.scene.sound.add('snd_closeDoor', Phaser.Sound.BaseSound);
        this.potionSound = this.scene.sound.add('snd_potion', Phaser.Sound.BaseSound);
    }

    
    preUpdate(time,delta)
    {
        super.preUpdate(time,delta);
    }
}