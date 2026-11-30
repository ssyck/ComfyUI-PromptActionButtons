# ComfyUI Prompt Action Buttons

A lightweight, zero-dependency frontend extension for **ComfyUI** that adds a compact **`[ Copy ] [ ✕ ] [ Paste ]`** button bar directly inside prompt text nodes (`CLIPTextEncode` and any node with a multiline `text` widget).

![Preview](assets/preview.webp)

## ✨ Features
- **Copy (`Copy`):** Instantly copies the current prompt to your clipboard.
- **Clear (`✕`):** Centered red clear button to wipe the text box in one click while preventing accidental overwrites between Copy and Paste.
- **Paste (`Paste`):** Replaces the prompt directly from your clipboard.
- **Universal Support:** Works automatically on `CLIPTextEncode`, `CLIPTextEncodeSDXL`, Flux/Qwen text encoders, and any custom node with a multiline `text` widget.
- **100% Workflow Safe:** Uses non-serialized DOM widgets (`serialize: false`), keeping your saved `.json` and `.png` workflows completely clean and compatible with vanilla ComfyUI.

## 📦 Installation

### Method 1: ComfyUI Manager (Recommended)
1. Open **ComfyUI Manager** → **Install via Git URL**.
2. Paste the repository URL:
   ```text
   https://github.com/ssyck/ComfyUI-PromptActionButtons
   ```
3. Restart ComfyUI and refresh your browser tab (`Ctrl + F5`).

### Method 2: Manual Installation
1. Navigate to your `ComfyUI/custom_nodes/` folder and clone the repository:
   ```bash
   cd ComfyUI/custom_nodes
   git clone https://github.com/ssyck/ComfyUI-PromptActionButtons
   ```
2. Restart ComfyUI and hard-refresh your browser (`Ctrl + F5`).

## 📝 Notes
- **Clipboard Permissions:** The first time you click **Paste**, your browser may ask for permission to read the clipboard — click **Allow**.

## 📄 License
MIT
