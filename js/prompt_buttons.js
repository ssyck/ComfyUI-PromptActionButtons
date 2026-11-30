import { app } from "../../scripts/app.js";

const ICONS = {
    copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    clear: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    paste: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4ade80" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
};

app.registerExtension({
    name: "Custom.ClearPromptButton",
    async beforeRegisterNodeDef(nodeType) {
        const onNodeCreated = nodeType.prototype.onNodeCreated;
        nodeType.prototype.onNodeCreated = function () {
            if (onNodeCreated) {
                onNodeCreated.apply(this, arguments);
            }

            const textWidget = this.widgets?.find(
                (w) => w.name === "text" && w.type === "customtext"
            );

            if (textWidget) {
                const container = document.createElement("div");
                container.style.display = "flex";
                container.style.alignItems = "center";
                container.style.gap = "5px";
                container.style.width = "100%";
                container.style.height = "100%";
                container.style.boxSizing = "border-box";
                container.style.padding = "2px 0";

                const createBtn = ({ svg, label = "", title, isDanger = false, onClick }) => {
                    const btn = document.createElement("button");
                    btn.title = title;
                    btn.innerHTML = label
                        ? `${svg}<span style="margin-left:5px;">${label}</span>`
                        : svg;

                    btn.style.flex = label ? "1" : "0 0 30px";
                    btn.style.height = "24px";
                    btn.style.display = "flex";
                    btn.style.alignItems = "center";
                    btn.style.justifyContent = "center";
                    btn.style.cursor = "pointer";
                    btn.style.backgroundColor = "#222";
                    btn.style.color = isDanger ? "#f87171" : "#ddd";
                    btn.style.border = `1px solid ${isDanger ? "#5c2b2b" : "#444"}`;
                    btn.style.borderRadius = "4px";
                    btn.style.fontSize = "12px";
                    btn.style.lineHeight = "1";
                    btn.style.padding = label ? "0 8px" : "0";
                    btn.style.margin = "0";
                    btn.style.boxSizing = "border-box";
                    btn.style.whiteSpace = "nowrap";
                    btn.style.overflow = "hidden";
                    btn.style.transition = "background-color 0.15s, border-color 0.15s";

                    btn.onmouseover = () => {
                        btn.style.backgroundColor = isDanger ? "#382020" : "#333";
                    };
                    btn.onmouseout = () => {
                        btn.style.backgroundColor = "#222";
                    };
                    btn.onmousedown = () => {
                        btn.style.backgroundColor = isDanger ? "#291616" : "#1a1a1a";
                    };
                    btn.onmouseup = () => {
                        btn.style.backgroundColor = isDanger ? "#382020" : "#333";
                    };

                    btn.onclick = async (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        await onClick(btn);
                    };
                    return btn;
                };

                const flashCheck = (btn, originalHTML, originalBorder) => {
                    btn.innerHTML = ICONS.check;
                    btn.style.borderColor = "#4ade80";
                    setTimeout(() => {
                        btn.innerHTML = originalHTML;
                        btn.style.borderColor = originalBorder;
                    }, 600);
                };

                // 1. Copy (слева)
                const copyBtn = createBtn({
                    svg: ICONS.copy,
                    label: "Copy",
                    title: "Copy prompt to clipboard",
                    onClick: async (btn) => {
                        const orig = btn.innerHTML;
                        try {
                            await navigator.clipboard.writeText(textWidget.value || "");
                            flashCheck(btn, orig, "#444");
                        } catch (err) {
                            console.warn("[ClearPromptButton] Clipboard write failed:", err);
                        }
                    }
                });

                // 2. Красненький X (по центру)
                const clearBtn = createBtn({
                    svg: ICONS.clear,
                    title: "Clear prompt",
                    isDanger: true,
                    onClick: (btn) => {
                        const orig = btn.innerHTML;
                        textWidget.value = "";
                        if (textWidget.callback) textWidget.callback(textWidget.value);
                        app.graph?.setDirtyCanvas(true, true);
                        flashCheck(btn, orig, "#5c2b2b");
                    }
                });

                // 3. Paste (справа)
                const pasteBtn = createBtn({
                    svg: ICONS.paste,
                    label: "Paste",
                    title: "Paste from clipboard",
                    onClick: async (btn) => {
                        const orig = btn.innerHTML;
                        try {
                            const clipText = await navigator.clipboard.readText();
                            if (clipText !== undefined && clipText !== null) {
                                textWidget.value = clipText;
                                if (textWidget.callback) textWidget.callback(textWidget.value);
                                app.graph?.setDirtyCanvas(true, true);
                                flashCheck(btn, orig, "#444");
                            }
                        } catch (err) {
                            console.warn("[ClearPromptButton] Clipboard read failed:", err);
                        }
                    }
                });

                container.appendChild(copyBtn);
                container.appendChild(clearBtn);
                container.appendChild(pasteBtn);

                const widget = this.addDOMWidget("prompt_action_buttons", "custom", container, {
                    serialize: false,
                });

                widget.computeSize = function (width) {
                    return [width, 32];
                };
            }
        };
    },
});
