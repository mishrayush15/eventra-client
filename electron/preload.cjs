const { contextBridge } = require('electron')

contextBridge.exposeInMainWorld('eventraDesktop', {
	platform: process.platform,
	isDesktop: true,
})
