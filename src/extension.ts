import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
	const disposable = vscode.commands.registerCommand('superthread-vscode.helloWorld', () => {
		vscode.window.showInformationMessage('Hello World from Superthread VSCode!');
	});

	context.subscriptions.push(disposable);
}

export function deactivate() { }
