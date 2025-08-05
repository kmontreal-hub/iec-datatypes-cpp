# IEC Datatypes for C/C++ - AS Code Extension

A VS Code extension that adds syntax highlighting and autocomplete for IEC 61131-3 datatypes and B&R Automation Studio keywords in C/C++ files, specifically designed for AS Code (B&R's Eclipse-based editor).

## ✨ Features

- **Syntax Highlighting**: IEC keywords (`BOOL`, `INT`, `REAL`, etc.) appear with the same color as C/C++ keywords (`int`, `float`, `char`, etc.)
- **Autocomplete**: Intelligent suggestions for IEC datatypes and B&R Automation Studio keywords
- **Hover Information**: Detailed documentation when hovering over IEC keywords
- **Theme Independent**: Works with any theme you have installed
- **AS Code Compatible**: Specifically designed for B&R's AS Code (Eclipse-based)

## 🎯 Supported Keywords

### IEC 61131-3 Datatypes
- **Boolean**: `BOOL`, `BOOLEAN`
- **Integer**: `SINT`, `INT`, `DINT`, `LINT`
- **Unsigned Integer**: `USINT`, `UINT`, `UDINT`, `ULINT`
- **Real**: `REAL`, `LREAL`
- **Time**: `TIME`, `LTIME`
- **Date/Time**: `DATE`, `TIME_OF_DAY`, `TOD`, `DATE_AND_TIME`, `DT`
- **String**: `STRING`, `WSTRING`
- **Byte**: `BYTE`, `WORD`, `DWORD`, `LWORD`
- **Character**: `CHAR`, `WCHAR`

### B&R Automation Studio Keywords
- `_INIT` - Initialization function
- `_CYCLIC` - Cyclic function
- `_LOCAL` - Local variable declaration
- `_GLOBAL` - Global variable declaration
- `_GLOBAL_RETAIN` - Global retain variable

## 🚀 Installation

### For AS Code Users
1. Download the `.vsix` file from the [Releases](https://github.com/kmontreal-hub/iec-datatypes-cpp/releases) page
2. Open AS Code
3. Go to Extensions (Ctrl+Shift+X)
4. Click "..." (More Actions)
5. Select "Install from VSIX..."
6. Choose the downloaded `.vsix` file
7. Restart AS Code

### For VS Code Users
1. Download the `.vsix` file from the [Releases](https://github.com/kmontreal-hub/iec-datatypes-cpp/releases) page
2. Open VS Code
3. Go to Extensions (Ctrl+Shift+X)
4. Click "..." (More Actions)
5. Select "Install from VSIX..."
6. Choose the downloaded `.vsix` file
7. Restart VS Code

## 🛠️ Development

### Prerequisites
- Node.js (v14 or later)
- npm or yarn

### Setup
```bash
# Clone the repository
git clone https://github.com/kmontreal-hub/iec-datatypes-cpp.git
cd iec-datatypes-cpp

# Install dependencies
npm install

# Compile the extension
npm run compile

# Package the extension
npx vsce package --allow-missing-repository
```

### Project Structure
```
iec-datatypes-cpp/
├── src/
│   └── extension.ts          # Main extension code
├── syntaxes/
│   ├── c.tmLanguage.json     # C grammar with IEC keywords
│   └── cpp.tmLanguage.json   # C++ grammar with IEC keywords
├── themes/
│   └── iec-datatypes-color-theme.json
├── package.json              # Extension manifest
└── README.md
```

## 🔧 How It Works

This extension uses **TextMate grammar injection** to add IEC keywords to the existing C/C++ syntax highlighting:

1. **Grammar Injection**: Uses `injectTo` to inject IEC keywords into existing C/C++ grammars
2. **Token Types**: IEC datatypes use `storage.type.c` tokens (same as `int`, `float`, etc.)
3. **Theme Independence**: Works with any theme because it uses standard token types
4. **AS Code Compatibility**: Uses grammar injection instead of replacement for better Eclipse compatibility

## 📝 Usage

Once installed, the extension will automatically:

1. **Highlight IEC keywords** with the same color as C/C++ keywords
2. **Provide autocomplete** when typing IEC keywords
3. **Show hover information** when hovering over IEC keywords

### Example
```c
void _INIT() {
    BOOL status = TRUE;
    INT counter = 0;
    REAL temperature = 25.5;
    TIME cycle_time = 1000;
    
    _LOCAL BOOL running = TRUE;
    _GLOBAL INT system_counter;
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Guidelines
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- IEC 61131-3 standard for industrial automation programming
- B&R Automation Studio for the development environment
- VS Code extension API for the development framework

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/kmontreal-hub/iec-datatypes-cpp/issues) page
2. Create a new issue with detailed information
3. Include your AS Code/VS Code version and operating system

---

**Note**: This extension is specifically designed for AS Code (B&R's Eclipse-based editor) but should also work with standard VS Code installations. 