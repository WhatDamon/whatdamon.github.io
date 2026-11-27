function getBrowserInfo() {
  var ua = navigator.userAgent;
  var name = null;
  var ver = "";
  var type = "old";

  // 1. Internet Explorer
  var m = ua.match(/MSIE\s+([\d.]+)/i);
  if (m) {
    name = "Internet Explorer";
    ver = m[1];
  }
  // 2. Opera
  else if (ua.indexOf("Opera") !== -1) {
    name = "Opera";
    m = ua.match(/Opera[/\s]([\d.]+)/i);
    if (m) ver = m[1];
  }
  // 3. Nordstjernen
  else if (ua.indexOf("Nordstjernen") !== -1) {
    name = "Nordstjernen";
    m = ua.match(/Nordstjernen\/([\d.]+)/i);
    if (m) ver = m[1];
    type = "quirks";
  }
  // 4. Goanna-based
  else if (/Goanna\//i.test(ua)) {
    m = ua.match(/(PaleMoon|K-Meleon|Basilisk)\/([\d.]+)/i);
    if (m) {
      name = m[1] === "PaleMoon" ? "Pale Moon" : m[1];
      ver = m[2];
      type = "quirks";
    } else {
      return null;
    }
  }
  // 5. Gecko-based
  else if (/Gecko\//i.test(ua)) {
    m = ua.match(
      /(Firefox|Phoenix|Firebird|SeaMonkey|Camino|RetroZilla)\/([\d.]+)/i
    );
    if (m) {
      name = m[1];
      ver = m[2];
      var major = parseInt(ver, 10);
      if (
        (name === "Firefox" && major > 3) ||
        (name === "SeaMonkey" && major >= 2)
      ) {
        return null;
      }
    } else {
      // No product name -> likely Mozilla Suite
      m = ua.match(/rv:([\d.]+)/i);
      if (m) {
        name = "Mozilla Suite";
        ver = m[1];
      } else {
        return null;
      }
    }
  }
  // 6. Netscape Navigator 2~4
  else if (
    /^Mozilla\/([2-4]\.\d+)/.test(ua) &&
    ua.indexOf("compatible") === -1
  ) {
    name = "Netscape";
    m = ua.match(/^Mozilla\/([\d.]+)/);
    if (m) ver = m[1];
  }
  // 7. Konqueror (KDE 3.x)
  else if (ua.indexOf("Konqueror") !== -1) {
    m = ua.match(/Konqueror\/([\d.]+)/i);
    if (m) {
      name = "Konqueror";
      ver = m[1];
      if (parseInt(ver, 10) > 3) return null;
    } else {
      return null;
    }
  }
  // 8. Chrome/Chromium 0.x or 1.x
  else if (/Chrome\//i.test(ua) || /Chromium\//i.test(ua)) {
    m = ua.match(/(Chrome|Chromium)\/([\d.]+)/i);
    if (m) {
      name = m[1];
      ver = m[2];
      if (parseInt(ver, 10) > 1) return null;
    } else {
      return null;
    }
  }
  // 9. Safari <= 3.x
  else if (/Safari\//i.test(ua) && /AppleWebKit\//i.test(ua)) {
    m = ua.match(/Version\/([\d.]+)/i);
    if (m) {
      name = "Safari";
      ver = m[1];
      if (parseInt(ver, 10) > 3) return null;
    } else {
      // No version tag -> Safari 1.x or 2.x
      name = "Safari";
      ver = "";
    }
  }
  // 10. Ladybird
  else if (/Ladybird\//i.test(ua)) {
    m = ua.match(/Ladybird\/([\d.]+)/i);
    if (m) {
      name = "Ladybird";
      ver = m[1];
      type = "quirks-cjk";
    } else {
      return null;
    }
  } else {
    return null;
  }

  return { name: name, version: ver, type: type };
}

// Keep this file compatible with browsers that cannot load JavaScript modules.
function showBrowserNote(notes) {
  var info = getBrowserInfo();
  var note = document.getElementById("browser-note");
  if (!info || !note) return;
  var message = notes[info.type] || notes.standard;
  var browser = info.name + (info.version ? " " + info.version : "");
  note.appendChild(document.createTextNode(message[0] + browser + message[1]));
  note.style.display = "block";
}

function hideUnavailableModernLink() {
  var hasESM =
    "noModule" in document.createElement("script") ||
    (typeof HTMLScriptElement !== "undefined" &&
      typeof HTMLScriptElement.supports === "function" &&
      HTMLScriptElement.supports("module"));
  var section = document.getElementById("legacy-modern-section");
  if (!hasESM && section) section.style.display = "none";
}

showBrowserNote({"quirks":["\u4f60\u5728\u4f7f\u7528","\uff1f\u770b\u8d77\u6765\u5b83\u66f4\u9002\u5408 Legacy Edition!"],"quirks-cjk":["Wow, ","! However, it has poor support for CJK. For a better experience, switch to another mainstream browser!"],"standard":["\u54c7\uff0c\u4f60\u5c45\u7136\u5728\u4f7f\u7528","\uff01\u6b22\u8fce\u6765\u5230 Legacy Edition\uff01"]});
hideUnavailableModernLink();
