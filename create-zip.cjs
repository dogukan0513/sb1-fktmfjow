const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

// Create a file to stream archive data to
const output = fs.createWriteStream('revitakor-shopify-theme.zip');
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level
});

// Listen for all archive data to be written
output.on('close', function() {
  console.log('✅ ZIP file created successfully!');
  console.log('📦 File size: ' + archive.pointer() + ' total bytes');
  console.log('🎉 You can now download revitakor-shopify-theme.zip');
});

// Good practice to catch warnings (ie stat failures and other non-blocking errors)
archive.on('warning', function(err) {
  if (err.code === 'ENOENT') {
    console.warn(err);
  } else {
    throw err;
  }
});

// Good practice to catch this error explicitly
archive.on('error', function(err) {
  throw err;
});

// Pipe archive data to the file
archive.pipe(output);

// Add the shopify-theme directory to the archive
archive.directory('shopify-theme/', false);

// Finalize the archive (ie we are done appending files but streams have to finish yet)
archive.finalize();