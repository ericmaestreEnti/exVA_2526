import { EVENTS } from '../core/events.js';

export class Stairs extends Phaser.Physics.Arcade.Sprite
{
    /**
    * @param {Phaser.Scene} _scene   - escena en la que se instanciará
    * @param {number} _posX          - posición X del sprite
    * @param {number} _posY          - posición Y del sprite
    * @param {string} _texture       - key/spriteTag del spritesheet/atlas
    */
    constructor(_scene,_posX,_posY,_texture)
    { //instanciar el objeto
     
    }

    onStudentReady(_student)
    {
     
    }

    setPieceType(_pieceType)
    {
        switch(_pieceType)
        {
            case 'cap':
                
                break;
            case 'segment':
                
                break;
            case 'base':
                
                break;              
        }    
    }    
}