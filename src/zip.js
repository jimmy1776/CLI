const { exec } = require('child_process');
const path = require('path');
const fs = require('fs')

const currentPath = path.resolve();
const filesDir   = path.resolve(currentPath, 'files');
const zippedDir  = path.resolve(currentPath, 'zipped');
const zipFile    = path.join(zippedDir, 'text.zip');

if(!fs.existsSync(zippedDir)){
    fs.mkdirSync(zippedDir)
}


let zipCommand;

if (process.platform === 'win32') {
  // Single quotes inside the -Command string avoid splitting on spaces.
  // -Force overwrites if the zip already exists.
  zipCommand =
    `powershell -NoProfile -Command "Compress-Archive -Path '${filesDir}\\*' -DestinationPath '${zipFile}' -Force"`;
} else {
  zipCommand = `zip "${zipFile}" "${filesDir}${path.sep}*"`;
}

exec(zipCommand, (error, stdout, stderr) => {
  if (error) {
    console.error('error', error.message);
    return;
  }
  if (stderr) {
    // zip/PowerShell sometimes writes warnings to stderr even on success
    console.warn('stderr', stderr);
  }
  console.log(stdout);
});
