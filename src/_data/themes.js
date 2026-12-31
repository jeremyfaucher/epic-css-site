const fs = require('node:fs');
const path = require('node:path');

module.exports = function () {
  const root = path.resolve(__dirname, '../../themes');
  return fs.readdirSync(root, { withFileTypes: true }).filter(entry => entry.isDirectory() && fs.existsSync(path.join(root, entry.name, 'theme.json')))
    .sort((a, b) => a.name.localeCompare(b.name)).map(entry => {
      const theme = JSON.parse(fs.readFileSync(path.join(root, entry.name, 'theme.json'), 'utf8'));
      if (theme.id !== entry.name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(theme.id) || theme.demo !== `/themes/demos/${theme.id}/`) {
        throw new Error(`Invalid theme directory or demo route for ${entry.name}`);
      }
      return theme;
    });
};
