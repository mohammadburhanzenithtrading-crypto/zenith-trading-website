import sharp from 'sharp';

async function removeWhite(inputPath, outputPath) {
  try {
    const { data, info } = await sharp(inputPath)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    for (let i = 0; i < data.length; i += info.channels) {
      const r = data[i];
      const g = data[i+1];
      const b = data[i+2];
      
      // if it's very close to white
      if (r > 240 && g > 240 && b > 240) {
        data[i+3] = 0; // set alpha to 0
      }
    }

    await sharp(data, {
      raw: {
        width: info.width,
        height: info.height,
        channels: info.channels
      }
    })
    .png()
    .toFile(outputPath);
    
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
