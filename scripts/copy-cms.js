// The editor ships as one prebuilt 5 MB file, so it is copied, not bundled.
const fs = require('fs');
const path = require('path');

fs.copyFileSync(
	require.resolve('netlify-cms/dist/netlify-cms.js'),
	path.resolve(__dirname, '../static/admin/netlify-cms.js')
);
