# Project Context & Engineering Rules

## 1. Project Identity

- **Name:** Kakuba (Web MVP first, Electron Migration)
- **Goal:** A VSCode-like, Local-First text editor for novel writing with a passive linting system for plot consistency.
- **Target:** MVP(Prototype) Deployment via Vercel (PWA) with future migration plan to Electron.

## 2. Technology Stack

- **Framework:** Next.js 14+ (App Router, Static Export output: 'export'), Electron
- **Language:** TypeScript (Strict mode).
- **State Management:** Zustand (Immer middleware required for nested updates).
- **Styling:** Tailwind CSS, shadcn/ui components (`class-variance-authority`), CSS Variables.
- **Editor Core:** Tiptap (Headless wrapper for ProseMirror).
- **Persistence(Web MVP):** Dexie.js (IndexedDB) implemented via **Repository/Adapter Pattern**.

## 3. Core Architecture Rules

### A. Feature-sliced Design (FSD)

- We follow a simplified version of FSD, focusing on "Vertical Slicing" rather than strict horizontal layering.
- Structural Reference:

```bash
app/              # Next.js routes
widgets/          # Composition layer (Layouts, Panels)
  Sidebar/
  EditorPanel/
  KeywordModal/
features/         # Vertical Slices (Domain Logic)
  editor/
  file-explorer/
  keyword-manager/
  settings/
shared/           # Low-level primitives
  types/          # Domain Entities (ProjectMeta, FileItem, etc.)
  adapters/       # StorageAdapter Implementation
  ui/             # shadcn components (dumb UI)
  lib/            # utils (cn, date formats)
  styles/         # global css
```

- Group **everything related to a specific domain** into a single folder under `src/features/`.
  - Example: `src/features/editor` should contain:
    - `components/`: Tiptap UI, Toolbar
    - `extensions/`: Linter, Custom Extensions
    - `hooks/`: `useEditorStore`, logic hooks
    - `utils/`: Editor specific helpers

#### Folder Roles

1. **`src/features/[domain]`**:
   - This is where 90% of the work happens.
   - Self-contained modules. Ideally, deleting a folder here should remove the feature entirely without breaking other parts of the app.
2. **`src/widgets/`**:
   - Composes multiple features into a UI block.
   - Example: `EditorPageLayout` connects `features/editor` and `features/file-explorer`.

3. **`src/shared/adapters/`**:
   - The ONLY place for side-effects like IndexedDB, Electron IPC, or LocalStorage.
   - Features import adapters to save data, but adapters never import features.

#### Dependency Rule

- `app` -> `widgets` -> `features` -> `shared`
- Horizontal Imports Forbidden: A Feature should NOT import another Feature directly.
  - If Feature A needs data from Feature B, pass it down from the Widget level or use a global Store.
  - Exception: Types defined in shared/types can be imported anywhere.

### B. IPC and Storage Adapter Pattern

- Abstraction First: The UI must treat data I/O abstractly via the StorageAdapter interface defined in schema.md.
- Preload/Bridge: For Electron, follow the IPC Pattern (Renderer <-> Preload <-> Main).
- Scope of Adapter: Handles FileItem CRUD, ProjectMeta IO, and Content IO.
- Scope of localStorage: Handles AppConfig (Theme, Global Settings) for instant load. Do NOT use the async Adapter for this.
- Constraints:
  - Do NOT call fs or dexie directly in React Components/Features.
  - Web implementation: IndexedDBAdapter.
  - Electron implementation: FileSystemAdapter (using Node.js fs).

### C. Actual File Structure & Loading Strategy

- Physical Structure (Expected):

```bash
MyProject/
  ├── .novel/      # Metadata storage
  │     └── config.json
  ├── drafts/      # Episode text files
  ├── archives/    # Note (Keyword) data
  └── resources/   # Image Assets
```

- File Explorer will manage the file structure of a project.
- Loading Strategy (Performance):
  - Init: Call getAllItems() (NOT getItems) at startup to load all metadata into memory.
  - Caching: The Linter needs knowledge of ALL 'Note' items immediately to highlight keywords. Store this list in useFileStore.
  - Lazy Content: Call readContent(id) only when the user creates/clicks a tab. Do not load text content at startup.

### D. Future Feature Awareness (Stubbing)

- Implementation Status: The following features are Out of Scope for the current phase. They will be implemented gradually as time permits, following this priority:
  1. Assets & Image Handling (High)
  2. Full-text Search (Medium)
  3. AI Agents (Low)
- Architecture Constraint:
  - Do NOT implement business logic or UI for these features now.
  - DO include their basic Interfaces/Types in schema.md (e.g., AssetItem, StorageAdapter.saveAsset) to prevent future architectural breakage.
  - Method Stubbing: In StorageAdapter, methods related to these features must simply throw a "Not Implemented" error or return null/dummy data.
  - Tiptap Protocol: Although image uploading is not implemented, the schema assumes future images will use the asset://{uuid} protocol. Keep this in mind when defining data types.

### E. Theming Strategy

- Dual-Layer Config:
  - Mode: System/Dark/Light (Affects global UI like Sidebar via Tailwind dark class).
  - Editor Overrides: Font family, font size, and editor background color.
- Implementation:
  - Do not complicate Tailwind config with dynamic JS values.
  - Use a DynamicStyleProvider component that reads Zustand config and injects CSS Variables (--editor-font, --editor-bg) into the :root.
