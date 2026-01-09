//Q1
// function path() {
//     console.log({ File: __filename, Dire: __dirname });
// }
// path()

//Q2
// function fileName(path) {
//     return path.split("/").pop();
// }
// console.log(fileName("/user/files/report.pdf"));

//Q3
// function pathBuild({ dire, name, ext }) {
//     return `${dire}/${name}/${ext}`
// }
// console.log(pathBuild({ dire: "/folder", name: "app", ext: ".js" }));

//Q4
// function getExt(path) {
//     return `.${path.split(".").pop()}`

// }
// console.log(getExt("/docs/readme.md"));

//Q5
// function getName(path) {
//     return `Name:${path.slice(10, 14)} Ext:${path.slice(14, 17)}`

// }
// console.log(getName("/home/app/main.js"));


//Anther Sol
// function getName(path) {
//     const file = path.split("/").pop();
//     const [name, ext] = file.split(".");
//     return { Name: name, Ext: "." + ext };
// }

// console.log(getName("/home/app/main.js"));

//Q6
// const path = require("path");

// function absolute(p) {
//     return path.isAbsolute(p);
// }

// console.log(absolute("/home/user/file.txt"));

//Q7
// function join(...params) {
//     return params.join("/")
// }
// console.log(join("src", "components", "App.js"));

//Q8
// const path = require("path")
// function getPath(params) {
//     return path.resolve(params)

// }
// console.log(getPath("./index.js"));

//Q9
// const path = require("path");
// function joinPath(p1, p2) {
//     return path.join(p1, p2)
// }
// console.log(joinPath("/folder1", "folder2/file.txt"));


//Q10
// const fs = require("fs");
// function deleteFile(filePath) {
//     fs.unlink(filePath, (err) => {
//         if (err) throw err;
//         console.log(`file ${filePath.split("/").pop()} is deleted`);
//     });

// }
// console.log(deleteFile("/path/to/file.txt"));

//Q11
// const fs = require("fs")
// function createFile(params) {
//     fs.mkdirSync(params, { recursive: true })
//     console.log("success");

// }
// createFile("./newFolder")

//Q12
// const EventEmitter = require("events")
// const emitter = new EventEmitter();

// emitter.on("start", () => {
//     console.log("welcome event triggerd");

// })
// emitter.emit("start")

//Q13
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("login", (p) => {
//     console.log(`user logged in is :${p}`);

// })
// emitter.emit("login", "Ahmed")

//Q14
// const fs = require("fs");

// function readFileSyncFunc(path) {
//     const content = fs.readFileSync(path, "utf8");
//     console.log("the file content =>", content);
// }

// readFileSyncFunc("./file.txt");

// Q15
// const fs = require("fs");

// function writeAsync(path, content) {
//   fs.writeFile(path, content, (err) => {
//     if (err) throw err;
//     console.log("File saved!");
//   });
// }

// writeAsync("./async.txt", "Async save");
// Q16
// const fs = require("fs");

// function exists(dir) {
//     return fs.existsSync(dir);
// }

// console.log(exists("./notes.txt"));

// Q17
// const os = require("os");

// function getSystemInfo() {
//     return { Platform: os.platform(), Arch: os.arch() };
// }

// console.log(getSystemInfo());