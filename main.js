const { app, BrowserWindow, globalShortcut, ipcMain, Menu, screen } = require('electron');
const path = require('path');
const fs = require('fs');

const WINDOW_HEIGHT = 270;
const DEFAULT_WIDTH = 780;
let mainWindow = null;
let isAlwaysOnTop = true;

function getSavePath() {
  return path.join(app.getPath('userData'), 'sunnyside-farm-save.json');
}

function readSaveFile() {
  try {
    const filePath = getSavePath();
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
  } catch (err) {
    console.error('Failed to load save:', err);
  }
  return null;
}

function getInitialBounds() {
  const display = screen.getPrimaryDisplay();
  const { x, y, width, height } = display.workArea;
  const winWidth = Math.min(DEFAULT_WIDTH, width);
  const saved = readSaveFile();

  if (saved && saved.windowPos && Number.isFinite(saved.windowPos.x) && Number.isFinite(saved.windowPos.y)) {
    return {
      x: Math.round(saved.windowPos.x),
      y: Math.round(saved.windowPos.y),
      width: winWidth,
      height: WINDOW_HEIGHT
    };
  }

  return {
    x: Math.round(x + (width - winWidth) / 2),
    y: Math.round(y + height - WINDOW_HEIGHT),
    width: winWidth,
    height: WINDOW_HEIGHT
  };
}

function createWindow() {
  Menu.setApplicationMenu(null);
  const bounds = getInitialBounds();
  const isLinux = process.platform === 'linux';

  mainWindow = new BrowserWindow({
    x: bounds.x,
    y: bounds.y,
    width: bounds.width,
    height: bounds.height,
    title: '',
    icon: path.join(__dirname, 'build', 'icon.png'),
    transparent: true,
    frame: false,
    titleBarStyle: 'hidden',
    autoHideMenuBar: true,
    resizable: isLinux,
    movable: true,
    minimizable: true,
    maximizable: false,
    fullscreenable: false,
    hasShadow: false,
    alwaysOnTop: isAlwaysOnTop,
    skipTaskbar: false,
    backgroundColor: '#00000000',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.setMenu(null);
  mainWindow.setMenuBarVisibility(false);
  mainWindow.setAlwaysOnTop(isAlwaysOnTop, 'screen-saver');
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  mainWindow.setIgnoreMouseEvents(true, { forward: true });
  mainWindow.loadFile(path.join(__dirname, 'index.html'));

  mainWindow.on('blur', () => {
    if (isAlwaysOnTop && mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.setAlwaysOnTop(true, 'screen-saver');
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

ipcMain.on('set-ignore-mouse', (_event, ignore) => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (ignore) {
    mainWindow.setIgnoreMouseEvents(true, { forward: true });
  } else {
    mainWindow.setIgnoreMouseEvents(false);
  }
});

ipcMain.handle('get-window-pos', () => {
  if (!mainWindow || mainWindow.isDestroyed()) return { x: 0, y: 0 };
  const [x, y] = mainWindow.getPosition();
  return { x, y };
});

ipcMain.on('set-window-pos', (_event, pos) => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  if (!pos || !Number.isFinite(pos.x) || !Number.isFinite(pos.y)) return;
  mainWindow.setPosition(Math.round(pos.x), Math.round(pos.y), false);
});

ipcMain.on('set-window-width', (_event, targetWidth) => {
  if (!mainWindow || mainWindow.isDestroyed()) return;
  const display = screen.getDisplayMatching(mainWindow.getBounds());
  const maxW = display.workArea.width;
  const w = Math.max(DEFAULT_WIDTH, Math.min(maxW, Math.round(targetWidth)));
  const bounds = mainWindow.getBounds();
  if (bounds.width === w) return;
  mainWindow.setBounds({ x: bounds.x, y: bounds.y, width: w, height: WINDOW_HEIGHT }, false);
});

ipcMain.handle('toggle-always-on-top', () => {
  isAlwaysOnTop = !isAlwaysOnTop;
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.setAlwaysOnTop(isAlwaysOnTop, 'screen-saver');
  }
  return isAlwaysOnTop;
});

ipcMain.handle('get-always-on-top', () => isAlwaysOnTop);

ipcMain.handle('load-save', () => readSaveFile());

ipcMain.handle('write-save', (_event, data) => {
  try {
    const filePath = getSavePath();
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Failed to write save:', err);
    return false;
  }
});

ipcMain.on('minimize-window', () => {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.minimize();
  }
});

ipcMain.on('quit-app', () => {
  app.quit();
});

app.whenReady().then(() => {
  createWindow();

  globalShortcut.register('CommandOrControl+Shift+F', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    if (mainWindow.isVisible()) {
      mainWindow.hide();
    } else {
      mainWindow.show();
    }
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
