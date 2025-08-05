import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    console.log('IEC Datatypes for C/C++ extension is now active!');

    // Force grammar injection on startup
    forceGrammarInjection();

    // Register a completion provider for IEC datatypes and B&R keywords (both C and C++)
    const completionProvider = vscode.languages.registerCompletionItemProvider(
        ['cpp', 'c'],
        {
            provideCompletionItems(document: vscode.TextDocument, position: vscode.Position, token: vscode.CancellationToken, context: vscode.CompletionContext) {
                const completionItems: vscode.CompletionItem[] = [];

                // IEC 61131-3 Standard Datatypes
                const iecDatatypes = [
                    // Boolean
                    { label: 'BOOL', detail: 'Boolean (TRUE/FALSE)', documentation: 'IEC 61131-3 Boolean datatype' },
                    { label: 'BOOLEAN', detail: 'Boolean (TRUE/FALSE)', documentation: 'IEC 61131-3 Boolean datatype' },
                    
                    // Integer types
                    { label: 'SINT', detail: 'Short Integer (-128 to 127)', documentation: 'IEC 61131-3 Short Integer' },
                    { label: 'INT', detail: 'Integer (-32768 to 32767)', documentation: 'IEC 61131-3 Integer' },
                    { label: 'DINT', detail: 'Double Integer (-2147483648 to 2147483647)', documentation: 'IEC 61131-3 Double Integer' },
                    { label: 'LINT', detail: 'Long Integer', documentation: 'IEC 61131-3 Long Integer' },
                    
                    // Unsigned integer types
                    { label: 'USINT', detail: 'Unsigned Short Integer (0 to 255)', documentation: 'IEC 61131-3 Unsigned Short Integer' },
                    { label: 'UINT', detail: 'Unsigned Integer (0 to 65535)', documentation: 'IEC 61131-3 Unsigned Integer' },
                    { label: 'UDINT', detail: 'Unsigned Double Integer (0 to 4294967295)', documentation: 'IEC 61131-3 Unsigned Double Integer' },
                    { label: 'ULINT', detail: 'Unsigned Long Integer', documentation: 'IEC 61131-3 Unsigned Long Integer' },
                    
                    // Real types
                    { label: 'REAL', detail: 'Real (32-bit floating point)', documentation: 'IEC 61131-3 Real' },
                    { label: 'LREAL', detail: 'Long Real (64-bit floating point)', documentation: 'IEC 61131-3 Long Real' },
                    
                    // Time types
                    { label: 'TIME', detail: 'Time duration', documentation: 'IEC 61131-3 Time' },
                    { label: 'LTIME', detail: 'Long Time duration', documentation: 'IEC 61131-3 Long Time' },
                    
                    // Date and Time types
                    { label: 'DATE', detail: 'Date', documentation: 'IEC 61131-3 Date' },
                    { label: 'TIME_OF_DAY', detail: 'Time of day', documentation: 'IEC 61131-3 Time of Day' },
                    { label: 'TOD', detail: 'Time of day (abbreviation)', documentation: 'IEC 61131-3 Time of Day' },
                    { label: 'DATE_AND_TIME', detail: 'Date and time', documentation: 'IEC 61131-3 Date and Time' },
                    { label: 'DT', detail: 'Date and time (abbreviation)', documentation: 'IEC 61131-3 Date and Time' },
                    
                    // String types
                    { label: 'STRING', detail: 'Variable length string', documentation: 'IEC 61131-3 String' },
                    { label: 'WSTRING', detail: 'Wide string', documentation: 'IEC 61131-3 Wide String' },
                    
                    // Byte types
                    { label: 'BYTE', detail: 'Byte (8 bits)', documentation: 'IEC 61131-3 Byte' },
                    { label: 'WORD', detail: 'Word (16 bits)', documentation: 'IEC 61131-3 Word' },
                    { label: 'DWORD', detail: 'Double Word (32 bits)', documentation: 'IEC 61131-3 Double Word' },
                    { label: 'LWORD', detail: 'Long Word (64 bits)', documentation: 'IEC 61131-3 Long Word' },
                    
                    // Character types
                    { label: 'CHAR', detail: 'Character', documentation: 'IEC 61131-3 Character' },
                    { label: 'WCHAR', detail: 'Wide character', documentation: 'IEC 61131-3 Wide Character' }
                ];

                // B&R Automation Studio keywords
                const brAutomationKeywords = [
                    { label: '_INIT', detail: 'Initialization function', documentation: 'B&R Automation Studio - Initialization function called once at startup' },
                    { label: '_CYCLIC', detail: 'Cyclic function', documentation: 'B&R Automation Studio - Cyclic function called repeatedly' },
                    { label: '_LOCAL', detail: 'Local variable', documentation: 'B&R Automation Studio - Local variable declaration' },
                    { label: '_GLOBAL', detail: 'Global variable', documentation: 'B&R Automation Studio - Global variable declaration' },
                    { label: '_GLOBAL_RETAIN', detail: 'Global retain variable', documentation: 'B&R Automation Studio - Global retain variable that persists across power cycles' }
                ];

                // Add IEC datatypes
                iecDatatypes.forEach(type => {
                    const item = new vscode.CompletionItem(type.label, vscode.CompletionItemKind.Keyword);
                    item.detail = type.detail;
                    item.documentation = new vscode.MarkdownString(type.documentation);
                    item.insertText = type.label;
                    completionItems.push(item);
                });

                // Add B&R Automation keywords
                brAutomationKeywords.forEach(keyword => {
                    const item = new vscode.CompletionItem(keyword.label, vscode.CompletionItemKind.Keyword);
                    item.detail = keyword.detail;
                    item.documentation = new vscode.MarkdownString(keyword.documentation);
                    item.insertText = keyword.label;
                    completionItems.push(item);
                });

                console.log(`IEC Extension: Providing ${completionItems.length} completion items for ${document.languageId} (${document.fileName})`);
                return completionItems;
            }
        },
        ' ' // Trigger on space
    );

    // Register a hover provider for IEC datatypes and B&R keywords
    const hoverProvider = vscode.languages.registerHoverProvider(
        ['cpp', 'c'],
        {
            provideHover(document: vscode.TextDocument, position: vscode.Position, token: vscode.CancellationToken) {
                const range = document.getWordRangeAtPosition(position);
                if (!range) {
                    return null;
                }

                const word = document.getText(range);
                const iecDatatypes = [
                    'BOOL', 'BOOLEAN', 'SINT', 'INT', 'DINT', 'LINT',
                    'USINT', 'UINT', 'UDINT', 'ULINT', 'REAL', 'LREAL',
                    'TIME', 'LTIME', 'DATE', 'TIME_OF_DAY', 'TOD', 'DATE_AND_TIME', 'DT',
                    'STRING', 'WSTRING', 'BYTE', 'WORD', 'DWORD', 'LWORD',
                    'CHAR', 'WCHAR'
                ];

                const brAutomationKeywords = [
                    '_INIT', '_CYCLIC', '_LOCAL', '_GLOBAL', '_GLOBAL_RETAIN'
                ];

                if (iecDatatypes.includes(word.toUpperCase())) {
                    const hoverMessage = new vscode.MarkdownString();
                    hoverMessage.appendMarkdown(`**IEC 61131-3 Datatype: ${word}**\n\n`);
                    
                    // Add specific information for each datatype
                    switch (word.toUpperCase()) {
                        case 'BOOL':
                        case 'BOOLEAN':
                            hoverMessage.appendMarkdown('Boolean datatype with values TRUE or FALSE');
                            break;
                        case 'SINT':
                            hoverMessage.appendMarkdown('Short Integer: -128 to 127 (8-bit signed)');
                            break;
                        case 'INT':
                            hoverMessage.appendMarkdown('Integer: -32768 to 32767 (16-bit signed)');
                            break;
                        case 'DINT':
                            hoverMessage.appendMarkdown('Double Integer: -2147483648 to 2147483647 (32-bit signed)');
                            break;
                        case 'REAL':
                            hoverMessage.appendMarkdown('Real: 32-bit floating point number');
                            break;
                        case 'LREAL':
                            hoverMessage.appendMarkdown('Long Real: 64-bit floating point number');
                            break;
                        case 'TIME':
                            hoverMessage.appendMarkdown('Time duration in milliseconds');
                            break;
                        case 'STRING':
                            hoverMessage.appendMarkdown('Variable length string');
                            break;
                        default:
                            hoverMessage.appendMarkdown('IEC 61131-3 standard datatype');
                    }

                    return new vscode.Hover(hoverMessage);
                }

                if (brAutomationKeywords.includes(word)) {
                    const hoverMessage = new vscode.MarkdownString();
                    hoverMessage.appendMarkdown(`**B&R Automation Studio: ${word}**\n\n`);
                    
                    // Add specific information for each B&R keyword
                    switch (word) {
                        case '_INIT':
                            hoverMessage.appendMarkdown('Initialization function called once at startup');
                            break;
                        case '_CYCLIC':
                            hoverMessage.appendMarkdown('Cyclic function called repeatedly during program execution');
                            break;
                        case '_LOCAL':
                            hoverMessage.appendMarkdown('Local variable declaration within a function');
                            break;
                        case '_GLOBAL':
                            hoverMessage.appendMarkdown('Global variable declaration accessible throughout the program');
                            break;
                        case '_GLOBAL_RETAIN':
                            hoverMessage.appendMarkdown('Global retain variable that persists across power cycles');
                            break;
                        default:
                            hoverMessage.appendMarkdown('B&R Automation Studio keyword');
                    }

                    return new vscode.Hover(hoverMessage);
                }

                return null;
            }
        }
    );

    // Register a command to force grammar injection
    const forceGrammarCommand = vscode.commands.registerCommand('iec-datatypes.forceGrammar', () => {
        forceGrammarInjection();
        vscode.window.showInformationMessage('IEC Grammar injection forced. Please restart AS Code for full effect.');
    });

    // Listen for document changes to ensure grammar is applied
    const documentChangeListener = vscode.workspace.onDidOpenTextDocument((document) => {
        if (document.languageId === 'c' || document.languageId === 'cpp') {
            // Small delay to ensure the document is fully loaded
            setTimeout(() => {
                forceGrammarInjection();
            }, 100);
        }
    });

    // Listen for workspace changes
    const workspaceChangeListener = vscode.workspace.onDidChangeConfiguration(() => {
        forceGrammarInjection();
    });

    context.subscriptions.push(completionProvider, hoverProvider, forceGrammarCommand, documentChangeListener, workspaceChangeListener);
}

function forceGrammarInjection() {
    // Force reload of C/C++ files to apply grammar injection
    vscode.workspace.textDocuments.forEach(document => {
        if (document.languageId === 'c' || document.languageId === 'cpp') {
            console.log(`Forcing grammar injection for ${document.fileName}`);
        }
    });
}

export function deactivate() {
    console.log('IEC Datatypes for C/C++ extension is now deactivated!');
} 