# Project name: Extract-techstack

### ℹ️ About the scripts:

### **🔵 `extract-dotnet-techstack.js`:**

Script automatically extracts the **tech stack** from a **C# `.csproj`** file of any project, including:

- **Language** (C#)
- **.NET Framework version** (e.g., 4.8)
- **UI framework** (Windows Forms or WPF)
- **Optional NuGet dependencies** (if added in the future)

### **🔵 `extract-js-techstack.js`:**

Script automatically extract the **tech stack** from **package.json** file of any project (_dependencies_ and _devDependencies_ blocks).

- It generates **ready-to-use Markdown badges** in the project’s standard style (flat, dark gray background `#424242`, version inside the label, recognizable logo).

- Includes **automatic filtering** and **categorization** of dependencies.

### ⚙️ Filtering behavior

- By default, the script **filters out unnecessary or environment-related packages** (like ESLint, Vite plugins, Prettier, etc.) to keep badge list clean and focused on the **_real project tech stack_**.
- For full mode: run the script with the **--all** flag to disable filtering and include **_every_** dependency found in `package.json`.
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

The script outputs badges (code in the terminal) like:

![C#](https://img.shields.io/badge/C%23_4.8-424242?logo=csharp&logoColor=white)
![.NET Framework](https://img.shields.io/badge/.NET_Framework_v4.8-424242)
![react](https://img.shields.io/badge/react_18.2.0-424242?logo=react&logoColor=61DAFB)
![react-router-dom](https://img.shields.io/badge/react_router_dom_6.23.0-424242?logo=react-router&logoColor=CA4245)
![eslint](https://img.shields.io/badge/eslint_9-424242?logo=eslint&logoColor=4B32C3)
![sass](https://img.shields.io/badge/sass_1.85.1-424242?logo=sass&logoColor=CC6699)
![gh-pages](https://img.shields.io/badge/gh_pages_6.1.1-424242?logo=github&logoColor=white)

# To start project:

- Make sure you're using **ESM** (not CommonJS). Set `"type": "module",` in **package.json**.
- Run `npm i`
- No extra commands required.

### 🧩 Tech Stack

![Node.js](https://img.shields.io/badge/Node.js-424242?logo=nodedotjs&logoColor=339933)
![inquirer](https://img.shields.io/badge/inquirer_12.10.0-424242)
![xml2js](https://img.shields.io/badge/xml2js_0.6.2-424242)

<details style="border:1px solid #d4d4d4; border-radius:2px; padding:1rem;">
<summary><h4 style="display:inline; padding-left:6px;">🗃 Dependencies</h4></summary>

```bash
npm init -y
npm install xml2js
npm install inquirer #for drag&drop
```

</details>
