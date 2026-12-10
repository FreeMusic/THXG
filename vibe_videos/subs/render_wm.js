ObjC.import('AppKit');
ObjC.import('Foundation');
function run(argv) {
  var font = $.NSFont.fontWithNameSize('PingFangSC-Semibold', 26);
  if (font.isNil()) font = $.NSFont.fontWithNameSize('STHeiti', 26);
  if (font.isNil()) return 'FONT MISSING';
  var attrs = $.NSMutableDictionary.dictionary;
  attrs.setObjectForKey(font, $.NSFontAttributeName);
  attrs.setObjectForKey($.NSColor.whiteColor.colorWithAlphaComponent(0.8), $.NSForegroundColorAttributeName);
  var str = $.NSString.stringWithString('智能生成');
  var ts = str.sizeWithAttributes(attrs);
  var img = $.NSImage.alloc.initWithSize({ width: 1920, height: 1080 });
  img.lockFocus;
  str.drawAtPointWithAttributes({ x: 1905 - ts.width, y: 1080 - 1032 - ts.height }, attrs);
  img.unlockFocus;
  var rep = $.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
  var png = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $.NSDictionary.dictionary);
  png.writeToFileAtomically('/Users/ball/Desktop/TY/vibe_videos/subs/wm_cn.png', true);
  return 'font=' + ObjC.unwrap(font.fontName) + ' w=' + Math.round(ts.width) + ' h=' + Math.round(ts.height);
}
