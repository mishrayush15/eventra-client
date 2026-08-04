const { app, BrowserWindow } = require('electron')
const path = require('path')

const isDev = !app.isPackaged

const createWindow = () => {
	const window = new BrowserWindow({
		width: 1366,
		height: 860,
		minWidth: 1100,
		minHeight: 700,
		fullscreen: true,
		fullScreenable: true,
		autoHideMenuBar: true,
		backgroundColor: '#f4f5ff',
		webPreferences: {
			preload: path.join(__dirname, 'preload.cjs'),
			contextIsolation: true,
			nodeIntegration: false,
			sandbox: false,
		},
	})

	if (isDev) {
		window.loadURL('http://localhost:5173')
		window.webContents.openDevTools({ mode: 'detach' })
		return
	}

	window.loadFile(path.join(__dirname, '..', 'dist', 'index.html'))
}

app.whenReady().then(() => {
	createWindow()

	app.on('activate', () => {
		if (BrowserWindow.getAllWindows().length === 0) {
			createWindow()
		}
	})
})

app.on('window-all-closed', () => {
	if (process.platform !== 'darwin') {
		app.quit()
	}
})
