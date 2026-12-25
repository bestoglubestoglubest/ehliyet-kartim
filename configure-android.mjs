import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const manifestPath = path.join(root, 'android/app/src/main/AndroidManifest.xml');

const admobAppId =
  process.env.ADMOB_APP_ID || 'ca-app-pub-3940256099942544~3347511713';

if (fs.existsSync(manifestPath)) {
  let xml = fs.readFileSync(manifestPath, 'utf8');
  if (!xml.includes('com.google.android.gms.ads.APPLICATION_ID')) {
    const metaTag = `        <meta-data\n            android:name="com.google.android.gms.ads.APPLICATION_ID"\n            android:value="${admobAppId}" />\n    </application>`;
    xml = xml.replace('</application>', metaTag);
    fs.writeFileSync(manifestPath, xml, 'utf8');
    console.log('AndroidManifest.xml icine AdMob App ID eklendi.');
  }
}

const iconSrc = path.join(root, 'icon-512.png');
const resDir = path.join(root, 'android/app/src/main/res');
if (fs.existsSync(iconSrc) && fs.existsSync(resDir)) {
  const mipmaps = [
    'mipmap-mdpi',
    'mipmap-hdpi',
    'mipmap-xhdpi',
    'mipmap-xxhdpi',
    'mipmap-xxxhdpi'
  ];
  for (const folder of mipmaps) {
    const dir = path.join(resDir, folder);
    if (fs.existsSync(dir)) {
      fs.copyFileSync(iconSrc, path.join(dir, 'ic_launcher.png'));
      fs.copyFileSync(iconSrc, path.join(dir, 'ic_launcher_round.png'));
      fs.copyFileSync(iconSrc, path.join(dir, 'ic_launcher_foreground.png'));
    }
  }
  console.log('Lacivert & Altin ikon Android launcher klasorlerine yerlestirildi.');
}
