// storage.js
function numberOfFiles(fileSize, fileUnit, driveSizeGb) {
    // 1. перевести всё в байты
    let sizeInBytes;
    switch (fileUnit) {
        case "B":
            sizeInBytes = fileSize;
            break;
        case "KB":
            sizeInBytes = fileSize * 1000;
            break;
        case "MB":
            sizeInBytes = fileSize * 1000 * 1000;
            break;
        default:
            throw new Error("Unknown unit");
    }

    const driveInBytes = driveSizeGb * 1000 * 1000 * 1000;

    // 2. сколько целых файлов влезет
    return Math.floor(driveInBytes / sizeInBytes);
}

console.log(numberOfFiles(500, "KB", 1)) //200
// --------------------------

function numberOfVideos1(videoSize, videoUnit, driveSize, driveUnit) {
    let videoSizeInBytes;
    switch (videoUnit) {
        case "B":
            videoSizeInBytes = videoSize;
            break;
        case "KB":
            videoSizeInBytes = videoSize * 1000;
            break;
        case "MB":
            videoSizeInBytes = videoSize * 1000 * 1000;
            break;
        case "GB":
            videoSizeInBytes = videoSize * 1000 * 1000 * 1000;
            break;
        default:
            videoSizeInBytes = "Invalid video unit";
    }

    let driveSizeInBytes;
    switch (driveUnit) {
        case "GB":
            driveSizeInBytes = driveSize * 1000 * 1000 * 1000;
            break;
        case "TB":
            driveSizeInBytes = driveSize * 1000 * 1000 * 1000 * 1000;
            break;
        default:
            driveSizeInBytes = "Invalid drive unit";
    }

    // variable is number or string
    if (typeof videoSizeInBytes === "string") return videoSizeInBytes;
    if (typeof driveSizeInBytes === "string") return driveSizeInBytes;

    return Math.floor(driveSizeInBytes / videoSizeInBytes);
}

console.log(numberOfVideos1(500, "MB", 100, "GB")); // 200
console.log(numberOfVideos1(1, "TB", 10, "TB")); // "Invalid video unit"
console.log(numberOfVideos1(2000, "MB", 100000, "MB")); // "Invalid drive unit"
console.log(numberOfVideos1(500000, "KB", 2, "TB")); // 4000
console.log(numberOfVideos1(1.5, "GB", 2.2, "TB")); // 1466

function numberOfVideos(videoSize, videoUnit, driveSize, driveUnit) {
    const videoUnits = {
        B: 1,
        KB: 1000,
        MB: 1000 ** 2,
        GB: 1000 ** 3,
    };

    const driveUnits = {
        GB: 1000 ** 3,
        TB: 1000 ** 4,
    };

    if (!videoUnits[videoUnit]) return "Invalid video unit";
    if (!driveUnits[driveUnit]) return "Invalid drive unit";

    const videoSizeInBytes = videoSize * videoUnits[videoUnit];
    const driveSizeInBytes = driveSize * driveUnits[driveUnit];

    return Math.floor(driveSizeInBytes / videoSizeInBytes);
}

module.exports = {
    numberOfVideos
};