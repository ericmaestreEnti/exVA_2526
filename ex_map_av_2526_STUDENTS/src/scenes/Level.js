import { LEVEL, LEVEL_SIZE, SCALE } from "../core/constants.js";
import { Door } from '../entities/Door.js';
import { Key } from '../entities/Key.js';
import { Npc } from '../entities/Npc.js';
import { Potion } from '../entities/Potion.js';
import { Spike } from '../entities/Spike.js';
import { Stairs } from '../entities/Stairs.js';
import { Student } from '../entities/Student.js';

import { EVENTS } from '../core/events.js';

export class Level extends Phaser.Scene
{
    constructor()
    {
        super({key:'level'});
    }

    preload()
    { //Carga assets en memoria
        this.cameras.main.setBackgroundColor('#000');
        
        this.load.setPath('assets/tiled/maps');
        //Cargo el json       
    }

    create()
    { //Pinta assets en pantalla
        
    }
} 