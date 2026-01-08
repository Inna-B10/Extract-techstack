### To start project:

```bash
npm init -y
npm install xml2js
npm install inquirer #for drag&drop
```

in **package.json** change `"type": "commonjs",` to `"type": "module",`

## ℹ️ About the script

### **🔹 `extract-dotnet-techstack.js`:**

script automatically extracts the **tech stack** from a **C# `.csproj`** project file, including:

- **Language** (C#)
- **.NET Framework version** (e.g., 4.8)
- **UI framework** (Windows Forms or WPF)
- **Optional NuGet dependencies** (if added in the future)

### **🔹 `extract-js-techstack.js`:**

script automatically extract the **tech stack** from **package.json** project file (_dependencies_ and _devDependencies_ blocks).

It generates **ready-to-use Markdown badges** in the project’s standard style (flat, dark gray background `#424242`, version inside the label, recognizable logo).

This script now includes **automatic filtering** and **categorization** of dependencies.

### ⚙️ Filtering behavior

- By default, the script **filters out unnecessary or environment-related packages** (like ESLint, Vite plugins, Prettier, etc.) to keep badge list clean and focused on the _real project tech stack_.
- The filtering uses the following patterns:

```js
const EXCLUDE_PATTERNS = [/^@types\//, /^eslint/, /eslint-plugin/, /plugin-/, /^vite-plugin/, /^@vitejs\//, /^prettier/, /prop-types/, /^webpack/, /^babel/]
```

### ⚙️ Categorization

Extracted badges are automatically grouped into two sections:

**Tech Stack**

Main frameworks and core technologies, such as:  
`Next.js, React, .NET, C#, JavaScript, TypeScript, Vite`

**Libraries & Technologies**

Additional npm packages, helper tools, and secondary libraries like:  
`axios, react-query, react-select, joi, clsx, uuid, sass, vite-plugin-react`

### **✍️ Usage example:**

### ❇️ Option 1: run

```bash
node extract-dotnet-techstack.js path/to/YourProject.csproj
```

or

```bash
node extract-js-techstack.js path/to/package.json
```

### ❇️ Option 2 (drag and drop): 🚨 Important! Use **bash** terminal

- ### **step 1:** run

```bash
node extract-dotnet-techstack.js
```

or

```bash
# Default mode (filter active)
node extract-js-techstack.js

# Show all dependencies, including eslint, prettier, etc.
node extract-js-techstack.js --all
```

- ### **step 2:**

  - drag and drop your file (**.csproj** or **package.json**) directly into the **terminal**
  - or enter the path manually — the script will find everything automatically.

---

The script outputs badges like:

### 🧩 Tech Stack

![C#](https://img.shields.io/badge/C%23_4.8-424242?logo=csharp&logoColor=white)
![.NET Framework](https://img.shields.io/badge/.NET_Framework_v4.8-424242)
![Windows Forms](https://img.shields.io/badge/Windows_Forms-424242?logo=windows&logoColor=white)

or

![react](https://img.shields.io/badge/react_18.2.0-424242?logo=react&logoColor=61DAFB)
![react-dom](https://img.shields.io/badge/react_dom_18.2.0-424242?logo=react&logoColor=61DAFB)
![react-router-dom](https://img.shields.io/badge/react_router_dom_6.23.0-424242?logo=react-router&logoColor=CA4245)
![vite](https://img.shields.io/badge/vite_5.2.0-424242?logo=vite&logoColor=646CFF)
![eslint](https://img.shields.io/badge/eslint_9-424242?logo=eslint&logoColor=4B32C3)
![sass](https://img.shields.io/badge/sass_1.85.1-424242?logo=sass&logoColor=CC6699)
![gh-pages](https://img.shields.io/badge/gh_pages_6.1.1-424242?logo=github&logoColor=white)
