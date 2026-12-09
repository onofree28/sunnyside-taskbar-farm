#!/usr/bin/env bash
set -e

APP_NAME="Sunnyside Taskbar Farm"
INSTALL_DIR="$HOME/.local/share/sunnyside-taskbar-farm"
DESKTOP_FILE="$HOME/.local/share/applications/sunnyside-taskbar-farm.desktop"
ARCHIVE="$(ls -t sunnyside-taskbar-farm-*.tar.gz "Sunnyside Taskbar Farm-"*.tar.gz dist/sunnyside-taskbar-farm-*.tar.gz dist/"Sunnyside Taskbar Farm-"*.tar.gz 2>/dev/null | head -n 1)"

if [ -z "$ARCHIVE" ]; then
  echo "Arquivo .tar.gz nao encontrado na pasta atual ou em dist/."
  exit 1
fi

echo "Instalando $APP_NAME em $INSTALL_DIR..."
rm -rf "$INSTALL_DIR"
mkdir -p "$INSTALL_DIR"
tar -xzf "$ARCHIVE" -C "$INSTALL_DIR" --strip-components=1
chmod +x "$INSTALL_DIR/sunnyside-taskbar-farm"

mkdir -p "$(dirname "$DESKTOP_FILE")"
cat > "$DESKTOP_FILE" <<EOF
[Desktop Entry]
Name=$APP_NAME
Comment=Cozy Idle Desktop Farm Companion
Exec="$INSTALL_DIR/sunnyside-taskbar-farm" --no-sandbox
Icon=$INSTALL_DIR/resources/app.asar.unpacked/build/icon.png
Terminal=false
Type=Application
Categories=Game;
EOF

echo "Pronto! $APP_NAME foi instalado e adicionado ao menu de aplicativos."
echo "Voce tambem pode rodar direto com: \"$INSTALL_DIR/sunnyside-taskbar-farm\""
