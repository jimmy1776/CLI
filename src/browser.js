const { exec } = require('child_process');

let command;

switch (process.platform) {
  case 'darwin': // macOS
    command = 'open -a "Google Chrome" https://google.com';
    break;
  case 'win32': // Windows
    command = 'start "" chrome https://google.com';
    break;
  default: // Linux
    command = 'xdg-open https://google.com';
}

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.log('error status code:', error.code);
  }
  if (stderr) {
    console.log('stderr:', stderr);
  }
  if (error || stderr) {
    return;
  }
  console.log(stdout);
});
