// ULTIMATE GEOLOGY MOD
// Massive manual list of real rocks, minerals, ores, gems, and materials
// NO world generation
// Save as: ultimate_geology.js

// =====================================================
// HELPERS
// =====================================================

function makeStone(name,color,density,hardness) {
    elements[name] = {
        color: color,
        behavior: behaviors.STURDYPOWDER,
        category: "stones",
        state: "solid",
        density: density,
        hardness: hardness,
        breakInto: "gravel"
    };
}

function makeOre(name,color,density,melt) {
    elements[name] = {
        color: color,
        behavior: behaviors.POWDER,
        category: "ores",
        state: "solid",
        density: density,
        hardness: 0.8,
        tempHigh: melt,
        stateHigh: "slag"
    };
}

function makeGem(name,color) {
    elements[name] = {
        color: color,
        behavior: behaviors.WALL,
        category: "gems",
        state: "solid",
        density: 3500,
        hardness: 1,
        glow: true
    };
}

// =====================================================
// IGNEOUS ROCKS
// =====================================================

makeStone("granite","#777777",2700,0.9);
makeStone("basalt","#222222",3000,1);
makeStone("andesite","#666666",2800,0.85);
makeStone("diorite","#bbbbbb",2800,0.85);
makeStone("gabbro","#444444",3100,0.95);
makeStone("obsidian","#111111",2600,1);
makeStone("rhyolite","#999999",2600,0.75);
makeStone("dacite","#888888",2700,0.8);
makeStone("komatiite","#334433",3100,1);
makeStone("pumice","#cccccc",700,0.2);
makeStone("pegmatite","#dddddd",2650,0.8);
makeStone("scoria","#552222",900,0.3);
makeStone("tuff","#aa9999",2000,0.4);
makeStone("ignimbrite","#999988",2400,0.5);
makeStone("syenite","#887766",2800,0.8);

// =====================================================
// SEDIMENTARY ROCKS
// =====================================================

makeStone("limestone","#d9d0b4",2400,0.5);
makeStone("sandstone","#c2a679",2200,0.5);
makeStone("shale","#555555",2400,0.4);
makeStone("chalk","#f5f5dc",1800,0.2);
makeStone("coalstone","#1a1a1a",1350,0.3);
makeStone("mudstone","#70543e",2300,0.45);
makeStone("siltstone","#a09080",2300,0.45);
makeStone("breccia","#7f6a50",2500,0.55);
makeStone("conglomerate","#8b7355",2500,0.55);
makeStone("dolomite","#d2c2a2",2850,0.7);
makeStone("travertine","#d8c9a3",2400,0.55);
makeStone("flint","#444444",2600,0.9);
makeStone("chert","#555544",2550,0.85);
makeStone("graywacke","#666655",2500,0.6);

// =====================================================
// METAMORPHIC ROCKS
// =====================================================

makeStone("marble","#f2f2f2",2700,0.8);
makeStone("slate","#404040",2800,0.75);
makeStone("gneiss","#8f8f8f",2900,0.9);
makeStone("quartzite","#dddddd",2650,1);
makeStone("schist","#777755",2800,0.8);
makeStone("phyllite","#666666",2750,0.7);
makeStone("hornfels","#333333",3000,0.95);
makeStone("serpentinite","#3d5c3d",2600,0.75);
makeStone("soapstone","#889977",2500,0.4);
makeStone("eclogite","#335544",3400,1);
makeStone("blueschist","#445577",3200,0.9);
makeStone("migmatite","#998877",2800,0.85);

// =====================================================
// METALLIC ORES
// =====================================================

makeOre("iron","#7a5f46",5200,1538);
makeOre("gold","#d4af37",19300,1064);
makeOre("copper","#b87333",8900,1085);
makeOre("silver","#cccccc",10490,961);
makeOre("tin","#aaaaaa",7310,232);
makeOre("lead","#555577",11340,327);
makeOre("nickel","#888866",8900,1455);
makeOre("zinc","#9999aa",7140,419);
makeOre("platinum","#dfe6e9",21450,1768);
makeOre("titanium","#9ea7aa",4500,1668);
makeOre("chromium","#8888aa",7190,1907);
makeOre("manganese","#775544",7210,1246);
makeOre("cobalt","#6666aa",8900,1495);
makeOre("bismuth","#ccbbdd",9780,271);
makeOre("lithium","#dddddd",535,180);
makeOre("mercury","#bbbbcc",13534,-39);
makeOre("aluminum","#cfd8dc",2700,660);
makeOre("magnesium","#eeeeee",1740,650);
makeOre("uranium","#55ff55",19050,1132);
makeOre("thorium","#99ff99",11720,1750);
makeOre("tungsten","#666666",19250,3422);
makeOre("molybdenum","#777777",10280,2623);
makeOre("osmium","#444466",22590,3033);
makeOre("iridium","#ccccff",22560,2446);
makeOre("rhodium","#ddddff",12410,1964);
makeOre("palladium","#eeeeff",12023,1555);
makeOre("vanadium","#778899",6110,1910);
makeOre("gallium","#ccccdd",5910,30);
makeOre("germanium","#999999",5323,938);
makeOre("cadmium","#bbbb99",8650,321);
makeOre("antimony","#aaaa88",6690,630);

// =====================================================
// RADIOACTIVE MATERIALS
// =====================================================

elements.uraninite = {
    color:["#22ff22","#44cc44","#77ff77"],
    behavior:behaviors.RADPOWDER,
    category:"radioactive",
    state:"solid",
    density:10970,
    hardness:1,
    glow:true
};

elements.plutonium = {
    color:["#00ff99","#00cc77","#55ffbb"],
    behavior:behaviors.RADPOWDER,
    category:"radioactive",
    state:"solid",
    density:19840,
    hardness:1,
    glow:true
};

// =====================================================
// GEMS
// =====================================================

makeGem("diamond","#b9f2ff");
makeGem("ruby","#cc0033");
makeGem("emerald","#00cc66");
makeGem("sapphire","#0044cc");
makeGem("amethyst","#9966cc");
makeGem("opal","#d6f5ff");
makeGem("topaz","#ffcc66");
makeGem("garnet","#990033");
makeGem("aquamarine","#66ffff");
makeGem("onyx","#111111");
makeGem("jade","#00aa66");
makeGem("peridot","#99ff66");
makeGem("tourmaline","#ff66cc");
makeGem("zircon","#ddddff");
makeGem("moonstone","#ddeeff");
makeGem("sunstone","#ffaa00");
makeGem("alexandrite","#66cc99");
makeGem("kunzite","#ffccff");
makeGem("lapis","#2244aa");
makeGem("malachite","#00aa55");

// =====================================================
// CRYSTALS & MINERALS
// =====================================================

makeStone("quartz","#eeeeee",2650,1);
makeStone("calcite","#ddd0bb",2710,0.5);
makeStone("feldspar","#d9c9b0",2560,0.7);
makeStone("mica","#999988",2800,0.4);
makeStone("gypsum","#f5f5f5",2300,0.2);
makeStone("halite","#ffffff",2160,0.2);
makeStone("pyrite","#d4af37",5000,0.8);
makeStone("magnetite","#333333",5170,1);
makeStone("hematite","#552222",5260,0.9);
makeStone("olivine","#88aa55",3300,0.8);
makeStone("beryl","#99ffcc",2760,0.9);
makeStone("corundum","#4444aa",3980,1);
makeStone("fluorite","#99ffdd",3180,0.6);
makeStone("apatite","#88ddff",3200,0.5);
makeStone("talc","#ddddcc",2700,0.1);
makeStone("sulfur","#ffff55",2070,0.2);

// =====================================================
// SPACE MATERIALS
// =====================================================

makeStone("meteorite","#555555",8000,1);
makeStone("moonrock","#999999",3300,0.8);
makeStone("marsrock","#aa5533",3500,0.85);
makeStone("asteroidstone","#666666",5000,1);

// =====================================================
// FANTASY MATERIALS
// =====================================================

makeOre("mythril","#66ffff",5000,2000);
makeOre("adamantite","#00ff00",7000,2500);
makeOre("orichalcum","#ff8800",6500,1800);
makeOre("aetherium","#88ccff",4500,1700);
makeOre("voidstone","#220022",9999,9999);
makeOre("hellstone","#ff2200",6000,3000);

// =====================================================
// MASSIVE EXTRA LIST
// =====================================================

const extraMinerals = [
"albite","allanite","andalusite","anhydrite","aragonite",
"augite","azurite","barite","bauxite","biotite",
"bornite","cassiterite","celestite","chalcedony","chalcopyrite",
"chromite","cinnabar","cryolite","diabase","epidote",
"galena","graphite","ilmenite","kaolinite","kyanite",
"limonite","monazite","nephrite","obsidian_glass","orthoclase",
"pentlandite","phosphate","rutile","scheelite","sodalite",
"spinel","stibnite","wolframite","zeolite","zoisite"
];

extraMinerals.forEach(mineral => {

    elements[mineral] = {
        color:"#888888",
        behavior:behaviors.STURDYPOWDER,
        category:"minerals",
        state:"solid",
        density:2500 + Math.random()*4000,
        hardness:0.2 + Math.random()*0.8
    };

});

console.log("ULTIMATE GEOLOGY MOD LOADED");
console.log("Hundreds of rocks, ores, minerals, crystals, gems, and materials added.");
