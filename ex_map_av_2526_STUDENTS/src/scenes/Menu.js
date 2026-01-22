export class Menu extends Phaser.Scene
{
    constructor()
    {
        super({key:'menu'});
    }

    preload()
    { //Carga assets en memoria
        this.cameras.main.setBackgroundColor('#000');
        
        this.load.setPath('assets/sprites/static');
        this.load.image('dust','spr_dustTrail.png');
        this.load.image('key','spr_key.png');
        this.load.image('potion','spr_potion.png');
        this.load.image('spike','spr_spike.png');
        
        this.load.setPath('assets/sprites/spritesheets');
        this.load.spritesheet('door','spr_door.png',
        {frameWidth:16,frameHeight:16});
        this.load.spritesheet('npc','spr_npc.png',
        {frameWidth:16,frameHeight:16});
        this.load.spritesheet('stairs','spr_stairs.png',
        {frameWidth:16,frameHeight:16});
        this.load.spritesheet('student','spr_student.png',
        {frameWidth:16,frameHeight:16});
        
        this.load.setPath('assets/tiled/tilesets');   
        this.load.image('ts-monochrome_tilemap_transparent','ts-monochrome_tilemap_transparent.png');

        this.load.setPath('assets/sprites/ui');
        this.load.image('interact','spr_interact.png');
        this.load.image('lvl1_msg','spr_level1_message.png');
        this.load.image('lvl2_msg','spr_level2_message.png');
        this.load.image('lvl3_msg','spr_level3_message.png');
        this.load.image('lvl4_msg','spr_level4_message.png');
                
        this.load.setPath('assets/fonts/');
        this.load.bitmapFont('LvlFont','DTM.png','DTM.fnt');
        this.load.bitmapFont('UItext','DSW15.png','DSW15.fnt');

        this.load.setPath('assets/sounds'); 
        //Música ambiente escena credits
        this.load.audio('snd_ambientCredits','snd_ambientCredits.mp3');
        //Música ambiente escena nivel level
        this.load.audio('snd_ambientLevel','snd_ambientLevel.mp3');
        //Música ambiente escena nivel mainMenu
        this.load.audio('snd_ambientMainMenu','snd_ambientMainMenu.mp3');
        //SFX de subir/bajar escaleras
        this.load.audio('snd_climb','snd_climb.mp3');
        //SFX de cerrar la puerta (al entrar por la puerta de salida)
        this.load.audio('snd_closeDoor','snd_closeDoor.wav');
        //SFX al hacer dash
        this.load.audio('snd_dash','snd_dash.wav');
        //SFX al morir por pinchos
        this.load.audio('snd_death','snd_death.wav');
        //SFX al pasar por una puerta cerrada con llave
        this.load.audio('snd_findKey','snd_findKey.wav');
        //SFX al caer al suelo desde el aire y tb el del botón del mainMenu
        this.load.audio('snd_grounded','snd_grounded.mp3');
        //SFX al saltar
        this.load.audio('snd_jump','snd_jump.wav');
        //SFX al coger llave
        this.load.audio('snd_pickUpKey','snd_pickUpKey.wav');
        //SFX al coger un powerUp (o perderlos)
        this.load.audio('snd_potion','snd_potion.wav');
        //SFX al caminar
        this.load.audio('snd_walk','snd_walk.wav');
        //SFX al hacer zoom
        this.load.audio('snd_zoom','snd_zoom.wav');
        //SFX al interactuar con el NPC para obtener isntrucciones
        this.load.audio('snd_msg','snd_msg.wav');
    }

    create()
    { //Pinta assets en pantalla
        const wide = this.scale.width;
        const high = this.scale.height;
        
        //Inicializo la UI
        this.titleText = this.add.bitmapText
        (
            wide/2,50,
            'LvlFont',
            'LITTLE THINGS',
            50  
        ).setOrigin(0.5);
        
        this.titleText = this.add.bitmapText
        (
            wide/2+120,80,
            'LvlFont',
            'Phaser Edition',
            20  
        ).setOrigin(1,0.5);
    }

    loadAnimations()
    {
        this.anims.create(
        {
            key: 'student_idle',
            frames:this.anims.generateFrameNumbers('student', 
            {start:0, end: 2}),
            frameRate: 3,
            repeat: -1
        });
        
        this.anims.create(
        {
            key: 'student_walk',
            frames:this.anims.generateFrameNumbers('student', 
            {start:12, end: 15}),
            frameRate: 10,
            repeat: -1
        });

        this.anims.create(
        {
            key: 'student_climb',
            frames:this.anims.generateFrameNumbers('student', 
            {start:24, end: 25}),
            frameRate: 4,
            repeat: -1
        });
        this.anims.create(
        {
            key: 'npc_idle',
            frames:this.anims.generateFrameNumbers('npc', { frames: [0, 5] }),
            frameRate: 4,
            repeat: -1
        });      
    }    
} 