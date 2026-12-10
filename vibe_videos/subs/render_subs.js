ObjC.import('AppKit');
ObjC.import('Foundation');

function run(argv) {
  var raw = $.NSString.stringWithContentsOfFileEncodingError(argv[0], $.NSUTF8StringEncoding, null);
  var items = JSON.parse(ObjC.unwrap(raw));
  var font = $.NSFont.fontWithNameSize('STSongti-SC-Bold', 54);
  if (font.isNil()) font = $.NSFont.fontWithNameSize('Songti SC Bold', 54);
  if (font.isNil()) return 'FONT MISSING';
  var out = [];
  for (var i = 0; i < items.length; i++) {
    var it = items[i];
    var shadow = $.NSShadow.alloc.init;
    shadow.setShadowOffset({ width: 0, height: -2 });
    shadow.setShadowBlurRadius(4);
    shadow.setShadowColor($.NSColor.blackColor.colorWithAlphaComponent(0.65));
    var attrs = $.NSMutableDictionary.dictionary;
    attrs.setObjectForKey(font, $.NSFontAttributeName);
    attrs.setObjectForKey($.NSColor.whiteColor, $.NSForegroundColorAttributeName);
    attrs.setObjectForKey($.NSColor.blackColor.colorWithAlphaComponent(0.85), $.NSStrokeColorAttributeName);
    attrs.setObjectForKey(-4.0, $.NSStrokeWidthAttributeName);
    attrs.setObjectForKey(shadow, $.NSShadowAttributeName);
    var str = $.NSString.stringWithString(it.text);
    var ts = str.sizeWithAttributes(attrs);
    var W = 1920, H = 140;
    var img = $.NSImage.alloc.initWithSize({ width: W, height: H });
    img.lockFocus;
    str.drawAtPointWithAttributes({ x: (W - ts.width) / 2, y: (H - ts.height) / 2 }, attrs);
    img.unlockFocus;
    var rep = $.NSBitmapImageRep.imageRepWithData(img.TIFFRepresentation);
    var png = rep.representationUsingTypeProperties($.NSBitmapImageFileTypePNG, $.NSDictionary.dictionary);
    png.writeToFileAtomically(it.png, true);
    out.push(it.png + ' w=' + Math.round(ts.width));
  }
  return 'font=' + ObjC.unwrap(font.fontName) + '\n' + out.join('\n');
}