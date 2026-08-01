const Jimp = require('jimp');

async function removeWhite(inputPath, outputPath) {
  try {
    const image = await Jimp.read(inputPath);
    const tolerance = 240; // Pixels with R,G,B > 240 will be transparent

    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function (x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];

      if (red > tolerance && green > tolerance && blue > tolerance) {
        this.bitmap.data[idx + 3] = 0; // Set alpha to 0
      }
    });

    await image.writeAsync(outputPath);
    console.log('Processed', inputPath);
  } catch (err) {
    console.error('Error processing', inputPath, err);
  }
}

async function main() {
  await removeWhite('src/assets/images/thousand_island.jpg', 'public/thousand_island.png');
  await removeWhite('src/assets/images/yellow_mustard.jpg', 'public/yellow_mustard.png');
  await removeWhite('src/assets/images/ranch.jpg', 'public/ranch.png');
  await removeWhite('src/assets/images/ranch_5l.jpg', 'public/ranch_5l.png');
  await removeWhite('src/assets/images/dutch_fries_5l.jpg', 'public/dutch_fries_5l.png');
}

main();
