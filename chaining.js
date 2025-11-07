const fs = require("fs");
const zlib = require("zlib");

// Compression
const readableStream = fs.createReadStream("input.txt");
const gzip = zlib.createGzip();
const compressedWritableStream = fs.createWriteStream("input.txt.gz");

console.log("Compressing input.txt to input.txt.gz...");
readableStream.pipe(gzip).pipe(compressedWritableStream);

compressedWritableStream.on("finish", () => {
  console.log("File compression completed");

  // Decompression (start only after compression finishes)
  const decompressReadableStream = fs.createReadStream("input.txt.gz");
  const gunzip = zlib.createGunzip();
  const decompressedWritableStream = fs.createWriteStream(
    "output_decompressed.txt"
  );

  console.log("Decompressing input.txt.gz to output_decompressed.txt...");

  decompressReadableStream.pipe(gunzip).pipe(decompressedWritableStream);

  decompressedWritableStream.on("finish", () => {
    console.log("File decompressed completely");
  });

  decompressedWritableStream.on("error", (err) => {
    console.log("Error occurred: " + err);
  });
});
