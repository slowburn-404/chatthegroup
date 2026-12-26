docker run -it --rm \
  -v "$(pwd):/workspace" \
  -w /workspace \
  -v "$HOME/. config/opencode:/root/.config/opencode" \
  -v opencode-data:/root/.local/share/opencode \
  openeuler/opencode:latest
