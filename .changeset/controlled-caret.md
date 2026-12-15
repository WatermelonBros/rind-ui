---
"@rind-ui/react": patch
---

Controlled roots render the value of the current props. Prompt Input, Mentions, Combobox, Tags Input, Listbox, Grid List, Tree View and Tag Group read the machine view of the last committed props during render, so a controlled text field rendered the previous value for one render: React wrote it back to the input and the caret jumped to the end after one character typed in the middle of the text. They now use the view `useMachine` computes from the props of the render.
