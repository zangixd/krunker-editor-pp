//might be incomplte 


const math = [
    "abs(x: num): num",
    "acos(x: num): num",
    "acosh(x: num): num",
    "asin(x: num): num",
    "asinh(x: num): num",
    "atan(x: num): num",
    "atan2(x: num, y: num): num",
    "atanh(x: num): num",
    "calcPerc(num: num, perc: num): num",
    "ceil(x: num): num",
    "cos(x: num): num",
    "cosh(x: num): num",
    "E: num",
    "exp(x: num): num",
    "floor(x: num): num",
    "hypot(...args: num[]): num",
    "lerp(x: num, y: num, z: num): num",
    "log(x: num): num",
    "max(...args: num[]): num",
    "min(...args: num[]): num",
    "PI2: num",
    "PI: num",
    "pow(x: num, y: num): num",
    "round(x: num): num",
    "roundDecimal(num: num, places: num): num",
    "roundToNearest(num: num, near: num): num",
    "sin(x: num): num",
    "sinh(x: num): num",
    "sqrt(x: num): num",
    "tan(x: num): num",
    "tanh(x: num): num",
    "toDeg(x: num): num",
    "toRad(x: num): num",
    "trunc(x: num): num",
];

export const api: Record<string, string[]> = {
    "": ["GAME", "Math"],

    "Math": math,
    "GAME.UTILS.math": math,

    "GAME": [
        "ADMIN",
        "ADS",
        "AI",
        "ANIM",
        "CAMERA",
        "changeGame(name: str, options: obj)",
        "CHAT",
        "CONFIG",
        "COOKIES",
        "DEFAULT",
        "ENTITIES",
        "INPUTS",
        "LIVE_OBJECTS",
        "log(...args: any)",
        "MODS",
        "NETWORK",
        "NFT",
        "OBJECTS",
        "OVERLAY",
        "PAYMENTS",
        "PLATFORM",
        "PLAYERS",
        "RAYCAST",
        "SCENE",
        "SETTINGS",
        "setTitle(title: str)",
        "SOUND",
        "STORAGE",
        "TIME",
        "TRIGGERS",
        "UI",
        "URLS",
        "UTILS",
    ],

    "GAME.ADMIN": [
        "ban(playerID)",
        "kick(playerID)",
    ],

    "GAME.ADS": [
        "playVideo()",
    ],

    "GAME.AI": [
        "list(): obj[]",
        "remove(sid)",
        "spawn(aid, name, x, y, z, data): obj",
    ],

    "GAME.CAMERA": [
        "attach()",
        "detach()",
        "envZone: num",
        "fov(val: num)",
        "getObj(): obj",
        "lookAt(x: num, y: num, z: num)",
        "move(x: num, y: num, z: num)",
        "position",
        "rotate(x: num, y: num, z: num)",
        "rotation",
        "shake(amnt: num)",
    ],

    "GAME.CAMERA.position": [
        "x: num",
        "y: num",
        "z: num",
    ],

    "GAME.CAMERA.rotation": [
        "x: num",
        "y: num",
        "z: num",
    ],

    "GAME.CHAT": [
        "broadcast(message, color)",
        "send(playerID, message, color)",
    ],

    "GAME.CONFIG": [
        "getClasses()",
        "getHost(): obj",
        "getMatch(): obj",
        "getSettings()",
        "getWeapons()",
    ],

    "GAME.COOKIES": [
        "has(name: str): bool",
        "load(name: str): str",
        "save(name: str, value: str)",
    ],

    "GAME.DEFAULT": [
        "disable3D()",
        "disablePlayerBehaviour()",
        "disablePrediction()",
        "disableServerSync()",
    ],

    "GAME.ENTITIES": [
        "clone(): obj",
        "despawn()",
        "findById(id: str): obj",
        "findByTag(tag: str): obj[]",
        "list(): obj[]",
        "spawn(archetype: str, x: num, y: num, z: num, options: obj): obj",
    ],

    "GAME.INPUTS": [
        "disableDefault()",
        "enableDefault()",
        "freeMouse()",
        "keyDown(keyCode): bool",
        "lockMouse()",
        "mouseMovement(): obj",
        "mousePos(): obj",
        "mousePosOverlay(): obj",
        "unlockMouse()",
    ],

    "GAME.LIVE_OBJECTS": [
        "addAsset(aid: str, x: num, y: num, z: num, scale: num, rotY: num, data: obj)",
        "addCube(x, y, z, w, h, l, s, data): obj",
    ],

    "GAME.MODS": [
        "load(url)",
        "reset()",
    ],

    "GAME.NETWORK": [
        "broadcast(id, data): bool",
        "send(id, data, playerID): bool",
    ],

    "GAME.NFT": [
        "hasWallet(playerID): bool",
        "ownedAssets(playerID, collection, callb): obj[]",
    ],

    "GAME.OBJECTS": [
        "getByInterface(id): obj[]",
        "getPathNodes(): obj[]",
        "list(): obj[]",
    ],

    "GAME.OVERLAY": [
        "arc(x, y, radius, startAngle, endAngle, counterClockwise)",
        "arcTo(x1, y1, x2, y2, radius)",
        "beginPath()",
        "bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y)",
        "clear()",
        "closePath()",
        "drawCircle(x, y, w, h, r, color, opac, center)",
        "drawImage(aid, x, y, w, h, r, opac)",
        "drawLine(x1, y1, x2, y2, thickness, color, opac)",
        "drawRect(x, y, w, h, r, color, opac, center)",
        "drawText(text, x, y, r, size, align, color, opac, font)",
        "ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, counterClockwise)",
        "fill()",
        "fillStyle(color)",
        "getSize(): obj",
        "globalAlpha(val)",
        "lineDashOffset(offset)",
        "lineJoin(option)",
        "lineTo(x, y)",
        "lineWidth(width)",
        "measureText(size, text, font): num",
        "moveTo(x, y)",
        "offset(x, y)",
        "quadraticCurveTo(cpx, cpy, x, y)",
        "restore()",
        "save()",
        "scale(scl)",
        "setTransform(a, b, c, d, e, f)",
        "stroke()",
        "strokeRect(x, y, width, height)",
        "strokeStyle(color)",
        "strokeText(text, x, y, maxWidth)",
        "transform(a, b, c, d, e, f)",
        "translate(x, y)",
    ],

    "GAME.PAYMENTS": [
        "authorizeSpend(player: obj, amount: num, callback: action, popup?: bool)",
        "charge(player: obj, amount: num, callback: action)",
        "getCurrencyBalance(player: obj, currency: str, callback: action)",
        "giveCurrency(player: obj, currency: str, amount: num, callback?: action)",
        "giveKR(player, val)",
        "giveSkin(player: obj, skinId: num, callback: action)",
        "takeCurrency(player: obj, currency: str, amount: num, callback: action)",
        "transact(player: obj, ops: obj[], authId: str, callback: action)",
    ],

    "GAME.PLATFORM": [
        "isBrowser(): bool",
        "isClient(): bool",
        "isMobile(): bool",
    ],

    "GAME.PLAYERS": [
        "disableMeshes()",
        "findByID(id): obj",
        "getSelf(): obj",
        "list(): obj[]",
        "toggleLOD(val)",
    ],

    "GAME.RAYCAST": [
        "from(x, y, z, xD, yD, dist): obj",
        "fromPlayer(player, dist): obj",
    ],

    "GAME.SCENE": [
        "addAsset(aid: str, x: num, y: num, z: num, scl: num, colr: str, data: obj, onLoadCallback: action)",
        "addCube(aid: str, colr: str, x: num, y: num, z: num, w: num, h: num, l: num, data: obj)",
        "addCustom(aid: str, colr: str, verts, x: num, y: num, z: num, tx: num, ty: num, tz: num, w: num, h: num, data: obj, castShadow)",
        "addDirLight(colr: str, x: num, y: num, z: num, w: num, l: num, h: num, data: obj)",
        "addLightBar(colr: str, x: num, y: num, z: num, w: num, l: num, h: num, data: obj, intensity: num, castShadow)",
        "addLightCone(colr: str, x: num, y: num, z: num, w: num, l: num, h: num, data: obj)",
        "addParticles(x: num, y: num, z: num, options: obj)",
        "addPlane(colr: str, x: num, y: num, z: num, w: num, h: num, data: obj)",
        "addPointLight(colr: str, x: num, y: num, z: num, distance: num, intensity: num, decay: num, castShadow)",
        "addRectLight(colr: str, x: num, y: num, z: num, w: num, l: num, intensity: num)",
        "addSign(x: num, y: num, z: num, w: num, l: num, text: str, data: obj)",
        "addSphere(aid: str, colr: str, x: num, y: num, z: num, w: num, h: num, l: num, data: obj)",
        "addSpotLight(colr: str, x: num, y: num, z: num, tx: num, ty: num, tz: num, distance: num, decay: num, intensity: num, angle: num, penumbra: num, castShadow)",
        "addSprite(aid: str, colr: str, x: num, y: num, z: num, w: num, h: num, l: num, data: obj)",
        "clear()",
        "movObj(obj: obj, x: num, y: num, z: num)",
        "posToScreen(x: num, y: num, z: num)",
        "removeObj(obj: obj)",
        "removeSkyDome()",
        "rotObj(obj: obj, x: num, y: num, z: num)",
        "scaleObj(obj: obj, x: num, y: num, z: num)",
        "setAmbientLight(color: str, intensity: num)",
        "setFog(color: str, distance: num)",
        "setSkyColor(color: str)",
        "setSkyDome(color1: str, color2: str, color3: str, data: obj)",
        "setSkyLight(color: str, intensity: num, sunAngX: num, sunAngY: num, distance: num)",
    ],

    "GAME.SETTINGS": [
        "get(key, val): str",
        "list(): str",
        "set(key, val)",
    ],

    "GAME.SOUND": [
        "play2D(aid, vol, rate, loop): obj",
        "play3D(aid, vol, x, y, z, rate, loop): obj",
        "stop(aid)",
    ],

    "GAME.STORAGE": [
        "load(accountName, gameName, callb)",
        "set(accountName, data, access, callb)",
        "transact(accountName, data, access, callb)",
        "update(accountName, data, access, callb)",
    ],

    "GAME.TIME": [
        "fixedDelta(): num",
        "freeze()",
        "getReadable(time): str",
        "now(): num",
        "unfreeze()",
    ],

    "GAME.TRIGGERS": [
        "execute(id, playerID?: str)",
        "getByInterface(id): obj[]",
        "list(): obj[]",
    ],

    "GAME.UI": [
        "addDIV(elementId, vis, styl, parentId): str",
        "addImage(assetId, elementId, vis, styl, parentId): str",
        "getDIVText(id): str",
        "getProp(id, prop): str",
        "getSize(): obj",
        "hideCrosshair()",
        "hideDefault()",
        "moveDIV(oldId, parentId, newId): str",
        "removeDIV(id)",
        "updateDIV(id, prop, val)",
        "updateDIVText(id, text)",
    ],

    "GAME.URLS": [
        "openDiscord()",
        "openOpensea()",
        "openTwitter()",
        "openYoutube()",
    ],

    "GAME.UTILS": [
        "anglDst(x: num, y: num): num",
        "copyToClipboard(txt: str)",
        "getDir2D(x: num, y: num, x2: num, y2: num): num",
        "getDir3D(x: num, y: num, z: num, x2: num, y2: num, z2: num): obj",
        "getDist2D(x1: num, y1: num, x2: num, y2: num): num",
        "getDist3D(x1: num, y1: num, z1: num, x2: num, y2: num, z2: num): num",
        "hexFromHue(value: num): str",
        "HEXtoRGB(hex: str): obj",
        "invertHex(hex: str): str",
        "math",
        "randFloat(min: num, max: num): num",
        "randInt(min: num, max: num): num",
        "replaceText(txt: str, segm: str, wit: str): str",
        "RGBtoHEX(r: num, g: num, b: num): str",
        "textContains(txt: str, search: str): bool",
        "toLower(str: str): str",
        "toUpper(str: str): str",
        "truncateText(str: str, ln: num, noDot: bool, start: bool): str",
    ],
};
