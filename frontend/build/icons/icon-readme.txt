ModelLab app icon files

Place the app icon files here to be picked up by electron-builder during packaging.

Required files (recommended names):
- icon.png        (PNG, at least 512x512)         -> used for Linux and general use
- icon.ico        (Windows multi-resolution .ico) -> used for Windows targets
- icon.icns       (macOS .icns)                  -> used for macOS targets

You provided an image attachment. To use it as the app icon:
1. Save the provided PNG as `frontend/build/icons/icon.png`.
2. Convert to .ico and .icns (tools/examples):
   - Linux/macOS with ImageMagick: `convert icon.png -resize 256x256 icon.ico`
   - macOS: use `iconutil` after creating an .iconset directory, e.g.:
       mkdir MyIcon.iconset
       sips -z 16 16     icon.png --out MyIcon.iconset/icon_16x16.png
       sips -z 32 32     icon.png --out MyIcon.iconset/icon_16x16@2x.png
       sips -z 128 128   icon.png --out MyIcon.iconset/icon_128x128.png
       iconutil -c icns MyIcon.iconset -o icon.icns
3. Commit the three files to the repo and push; the GitHub Actions workflow will then find them at `frontend/build/icons/`.

If you'd like, I can try to auto-generate `.ico` and `.icns` from a provided base64 PNG; paste the base64 data here and I'll create them.
