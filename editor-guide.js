/* Editor tour: opens from the sidebar */
(function () {
  var guide = [
    ['Top title bar and menu bar', [
      ['Menus', 'File, Edit, Selection, View, Go, Run, and ... (which holds extra menus like Terminal and Help).'],
      ['Navigation arrows (← →)', 'Jump back and forward between recently viewed files or cursor positions.'],
      ['Search bar (Command Center)', 'Search for files, run commands, or jump to symbols quickly.'],
      ['Chat / Copilot icon (with dropdown)', 'Opens GitHub Copilot Chat, inline chat, or agent options.'],
      ['Code / Window icon (</>)', 'Quick action for opening or toggling the editor/agent view.'],
      ['Layout controls (top right)', 'Customize Layout (window grid icon), Toggle Primary Side Bar (left panel), Toggle Panel (bottom terminal/output panel) and Toggle Secondary Side Bar (right panel).'],
      ['Window controls', 'Minimize (—), Maximize/Restore (□), and Close (×).']]],
    ['Restricted Mode banner', [
      ['The message', '“Restricted Mode is intended for safe code browsing. Trust this window to enable all features.”'],
      ['Manage', 'Opens Workspace Trust settings so you can trust the folder or window.'],
      ['Learn More', 'Opens documentation explaining Restricted Mode.'],
      ['×', 'Dismisses the banner.']]],
    ['Left Activity Bar (dark vertical bar)', [
      ['Explorer (two overlapping pages)', 'Browse and manage your project files and folders.'],
      ['Search (magnifying glass)', 'Search and replace text across all files in your workspace.'],
      ['Source Control (Git branch)', 'Track changes, stage files, commit, push, and manage Git branches.'],
      ['Run and Debug (play button with a bug)', 'Run your code, set breakpoints, and inspect variables.'],
      ['Extensions (four squares)', 'Search for, install, and manage editor extensions.'],
      ['Accounts (your profile picture near the bottom)', 'Sign in to GitHub/Microsoft, manage Settings Sync, and switch accounts.'],
      ['Manage (gear icon at the bottom)', 'Access Settings, Keyboard Shortcuts, Themes, Profiles, and Command Palette.']]],
    ['Editor tab bar', [
      ['Welcome tab (×)', 'Shows the currently open tab (with a close button).'],
      ['Split Editor Right (split rectangle icon)', 'Opens another editor pane side by side.'],
      ['More Actions (...)', 'Options for closing tabs, reopening closed editors, or changing tab layout.']]],
    ['Bottom status bar (purple bar): left side', [
      ['Remote Window (><)', 'Connect to SSH, WSL, Dev Containers, or Tunnels.'],
      ['Restricted Mode (shield icon)', 'Indicates the window is in Restricted Mode (click to trust it).'],
      ['Problems (⊗ 0 ⚠ 0)', 'Live count of code errors (⊗) and warnings (⚠).']]],
    ['Bottom status bar: right side', [
      ['Copilot / AI status icon (crossed out)', 'Shows Copilot is currently disabled or unavailable in Restricted Mode.'],
      ['Notifications (bell icon)', 'Displays alerts, extension updates, and system messages.']]]
  ];

  var features = [
    ['Code editing and workbench', [
      ['IntelliSense', 'Smart autocomplete, parameter info, quick documentation, and refactoring powered by language servers.'],
      ['Navigation and search', 'Go to Definition, Peek Definition, Go to Line (Ctrl+G), and fast workspace-wide search and replace (with regex support).'],
      ['Multi-cursor and productivity', 'Multiple cursors, block selection, snippets, Emmet support (HTML/CSS), auto-save, and format-on-save.'],
      ['Command Palette (Ctrl+Shift+P / Cmd+Shift+P)', 'Keyboard-first access to every command, setting, and action.'],
      ['Flexible layout and windows', 'Drag-and-drop editor groups, split panes, Zen Mode, customizable editor title toolbars, and moving editors into separate windows.'],
      ['Markdown editor', 'Built-in preview, link navigation, and inline comment threads (including pull request reviews) inside Markdown files.'],
      ['Accessibility', 'Deep screen reader support across find/replace, terminals, quick inputs, and chat carousels.']]],
    ['AI development and agents', [
      ['GitHub Copilot integration', 'Inline code completions, hover-based inline chat, and a model picker with Auto, featured and recently used models, and custom model management.'],
      ['Local, background and cloud agents', 'Delegate coding tasks to agents that run in the background or cloud, steer or queue messages mid-conversation, and isolate work using branches or Git worktrees.'],
      ['Agent customizations', 'Slash commands (such as /compact, /agents and /hooks), custom prompt files, skills, and the MCP (Model Context Protocol) registry.'],
      ['Diagnostics integration', 'Agents can read workspace errors and warnings with tools like getDiagnostics.'],
      ['AI attribution', 'Optional settings to add co-author trailers to commits for AI-generated code.']]],
    ['Integrated browser and automation', [
      ['Integrated browser', 'Built-in browser panel that can follow your system or editor color theme.'],
      ['Browser tools for agents', 'Navigate pages, take screenshots, read content, click, hover and drag, type into forms, and run custom Playwright code without extra dependencies.']]],
    ['Debugging, testing and terminal', [
      ['Integrated terminal', 'Multiple full shells (PowerShell, Bash, Zsh, etc.) in the panel or editor area, with split panes and find.'],
      ['Advanced debugging', 'Conditional breakpoints, multi-select breakpoint deletion, watch expressions, and call stacks.'],
      ['Debug Console', 'Named filter presets saved in settings.json with live match counts.'],
      ['Variables and disassembly', 'Hex value formatting, auto-expanding scopes, loaded script origin hints, and a Disassembly editor with Go to Address.'],
      ['Multi-session control', 'Compound debugging with single-session disconnect and Run Without Debugging shortcuts.'],
      ['Testing view', 'Test Explorer to discover, run, debug, and track test results inline.'],
      ['Task automation', 'Automate builds, linters, and custom scripts using tasks.json.']]],
    ['Source control (Git)', [
      ['Built-in Git', 'Stage and unstage hunks, write commits, switch branches, inspect inline diffs, and resolve merge conflicts.'],
      ['Multi-root workspaces', 'Manage several independent project folders in one window.']]],
    ['Remote and cloud development', [
      ['Remote environments', 'Connect to SSH hosts, WSL (Windows Subsystem for Linux), Dev Containers (with idle-stop and restart handling), and Dev Tunnels.'],
      ['Editor for the Web', 'Lightweight browser-based editor for quick edits and repository reviews without local setup.']]],
    ['Extensions and customization', [
      ['Extensions Marketplace', 'Tens of thousands of extensions for languages, frameworks, Docker, themes, linters, and formatters.'],
      ['Profiles', 'Separate extensions, settings, keybindings, and layout for different languages or workflows.'],
      ['Settings Sync', 'Sync themes, keybindings, extensions, snippets, and settings across devices.'],
      ['Modal editors', 'Streamlined windows for Settings, Keyboard Shortcuts, Profiles, AI/Language Models, and Workspace Trust.']]]
  ];

  var open = document.getElementById('editor-guide-btn');
  if (!open) return;

  function el(tag, text, css) {
    var n = document.createElement(tag);
    if (text) n.textContent = text;
    if (css) n.style.cssText = css;
    return n;
  }

  var box = el('dialog', '', 'width:min(680px,94vw);max-height:86vh;margin:auto;padding:0;border-radius:16px;border:1px solid var(--border-color);background:var(--bg-panel);color:var(--text-primary);');
  box.setAttribute('aria-label', 'Editor tour');
  var head = el('div', '', 'position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:14px 20px;background:var(--bg-panel);border-bottom:1px solid var(--border-color);');
  var close = el('button', '✕', 'padding:4px 10px;cursor:pointer;');
  close.setAttribute('aria-label', 'Close');
  close.onclick = function () { box.close(); };
  head.append(el('h2', 'Editor tour', 'font-weight:700;font-size:16px;'), close);
  var body = el('div', '', 'padding:4px 20px 20px;');

  [['The window', guide], ['Major features', features]].forEach(function (part) {
    body.append(el('h2', part[0], 'font-weight:700;font-size:16px;margin:18px 0 0;'));
  part[1].forEach(function (section, i) {
      body.append(el('h3', (i + 1) + '. ' + section[0], 'font-weight:700;font-size:14px;margin:18px 0 6px;'));
      var list = el('ul', '', 'list-style:disc;padding-left:18px;font-size:13px;line-height:1.6;');
      section[1].forEach(function (item) {
        var li = el('li');
        li.append(el('strong', item[0] + ': '), document.createTextNode(item[1]));
        list.append(li);
      });
      body.append(list);
    });
  });

  box.append(head, body);
  document.body.append(box);
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  /* keep editor shortcuts from firing behind the open guide */
  box.addEventListener('keydown', function (e) { e.stopPropagation(); });
  function show() { box.showModal(); box.scrollTop = 0; }
  open.addEventListener('click', show);
  var headerBtn = document.getElementById('editor-guide-top');
  if (headerBtn) headerBtn.addEventListener('click', show);
})();
