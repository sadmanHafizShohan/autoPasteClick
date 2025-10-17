// ==Script==
// @name         Auto Paste Copied Text on Input Click (Main)
// @version      1.0
// @description  Automatically paste clipboard text when clicking on input or textarea fields
// @author       Shohan
// ==/Script==

(function () {
    'use strict';

    async function pasteClipboardText(event) {
        try {
            const text = await navigator.clipboard.readText();
            if (!text) return;

            const el = event.target;
            if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
                el.value = text;
                el.dispatchEvent(new Event("input", { bubbles: true }));
                console.log(`✅ Auto-pasted clipboard text into ${el.tagName.toLowerCase()}`);
            }
        } catch (err) {
            console.warn("⚠️ Clipboard read failed. Browser permission needed.", err);
        }
    }

    document.addEventListener("click", pasteClipboardText, true);
})();
