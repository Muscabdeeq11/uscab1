    (() => {
        const el = (t) => document.createElement(t);
        const $ = (id) => document.getElementById(id);
        const view = $("view");

       
        const chapters = {
            1: [
                { t: "Object Literal", c: `let student = { name: "Ali", age: 26, major: "Computer Science" };\nconsole.log(student);` },
                { t: "Dot Notation", c: `let student = { name: "Ali", age: 20 };\nconsole.log("Name:", student.name);\nconsole.log("Age:", student.age);` },
                { t: "Bracket Notation", c: `let student = { name: "ABDI", age: 20 };\nconsole.log(student["name"]);` },
                { t: "Modify Properties", c: `let student = { name: "KARAAMA", age: 20 };\nstudent.age = 21;\nconsole.log("Updated Student:", student);` },
                { t: "Add New Properties", c: `let student = { name: "XASHI" };\nstudent.phone = "+252-0613434174";\nconsole.log(student);` },
                { t: "Object Method", c: `let student = {\n  name: "MUSCAB",\n  greet: function() {\n    console.log("Hello, my name is " + this.name);\n  }\n};\nstudent.greet();` },
                { t: "Constructor Function", c: `function Student(name, age) {\n  this.name = name;\n  this.age = age;\n}\nlet s1 = new Student("Ali", 20);\nconsole.log(s1);` },
                { t: "Class Syntax", c: `class Car {\n  constructor(brand, year) {\n    this.brand = brand; this.year = year;\n  }\n}\nlet myCar = new Car("BMW", 2012);\nconsole.log(myCar);` },
                { t: "for...in Loop", c: `let user = { name: "MUSCAB", age: 19 };\nfor(let key in user) {\n  console.log(key + ": " + user[key]);\n}` },
                { t: "JSON.stringify", c: `let obj = { name: "MUSCAB", age: 18 };\nconsole.log(JSON.stringify(obj));` }
            ],
            2: [
                { t: "Arrow Function", c: `const greet = (name) => "Hello " + name;\nconsole.log(greet("Musab"));` },
                { t: "Rest Parameter", c: `function sum(...numbers) {\n  return numbers.reduce((a, b) => a + b, 0);\n}\nconsole.log(sum(10, 20, 30, 40));` },
                { t: "IIFE", c: `(function() {\n  console.log("I run immediately!");\n})();` },
                { t: "Callback Function", c: `function process(name, callback) {\n  console.log("Processing...");\n  callback(name);\n}\nprocess("Ali", (n) => console.log("Done: " + n));` }
            ],
            3: [
                { t: "DOM Styling", c: `console.log("Example: document.body.style.backgroundColor = 'blue'");` },
                { t: "Create Element", c: `const btn = document.createElement("button");\nbtn.textContent = "New Button";\nconsole.log("Element Created:", btn);` }
            ]
        };

           const pages = ["HOME", "COURSES", "ABOUT", "CONTACT"];
        pages.forEach(p => {
            const btn = el("button");
            btn.textContent = p;
            btn.onclick = () => go(p);
            $("navbar").append(btn);

            const sBtn = el("div");
            sBtn.textContent = p;
            sBtn.onclick = () => { go(p); toggleSidebar(); };
            $("sidebar").append(sBtn);
        });

        window.toggleSidebar = () => {
            const sb = $("sidebar");
            sb.style.left = sb.style.left === "0px" ? "-280px" : "0px";
        };

        function go(p) {
            view.innerHTML = "";
            if(p === "HOME") home();
            if(p === "COURSES") courses();
            if(p === "ABOUT") about();
            if(p === "CONTACT") contact();
        }

        function home() {
            view.innerHTML = `
                <div class="card" style="text-align:center">
                    <h2 style="font-size:2.5rem">Welcome Back!</h2>
                    <p style="color:var(--text-muted); font-size:1.2rem">Learning JavaScript is now more interactive and stylish.</p>
                    <button class="run-btn" onclick="go('COURSES')">Explore Courses →</button>
                </div>
            `;
        }

        function courses() {
            view.innerHTML = "<h2>Available Modules</h2>";
            const titles = { 1: "CHEP 7 Object Oriented JS", 2: "CHEP 8 Advanced Functions", 3: "CHEP 9 DOM Mastery" };
            [1,2,3].forEach(ch => {
                const b = el("button");
                b.textContent = titles[ch];
                b.className = "run-btn";
                b.style.marginRight = "10px";
                b.onclick = () => renderChapter(ch);
                view.append(b);
            });
        }

        function renderChapter(ch) {
            view.innerHTML = `<h2>Chapter ${ch}</h2>`;
            chapters[ch].forEach(item => {
                const card = el("div");
                card.className = "card";
                card.innerHTML = `<h3>${item.t}</h3><pre><code>${item.c}</code></pre>`;
                
                const output = el("div");
                output.className = "output";
                output.textContent = "Output will appear here...";

                const btn = el("button");
                btn.className = "run-btn";
                btn.innerHTML = "<span>▶</span> Run Example";
                btn.onclick = () => {
                    output.textContent = "";
                    try {
                        const logger = { log: (...a) => {
                            output.textContent += a.map(x => typeof x === 'object' ? JSON.stringify(x, null, 2) : x).join(" ") + "\n";
                        }};
                        new Function("console", item.c)(logger);
                    } catch(e) { output.textContent = "Error: " + e; }
                };

                card.append(btn, output);
                view.append(card);
            });
        }

        function about() {
            view.innerHTML = `
                <div class="card about-grid">
                    <img src="MUSCAB.jpeg" class="profile-img" onerror="this.src='https://via.placeholder.com/250'">
                    <div>
                        <h2>Musab Dek Hassan</h2>
                        <p><b>ID:</b> cs1501028 | <b>University:</b> Jazeera (B15A)</p>
                        <p>I am a passionate developer skilled in Photoshop, HTML, and JavaScript. This platform is my playground for modern web experiments.</p>
                        <p>📧 musabdek78@gmail.com</p>
                    </div>
                </div>
            `;
        }

        function contact() {
            view.innerHTML = `
                <div class="card" style="max-width:600px; margin:auto">
                    <h2>Get In Touch</h2>
                    <form id="cf">
                        <input id="n" type="text" placeholder="Full Name" required>
                        <input id="e" type="email" placeholder="Email Address" required>
                        <textarea id="m" rows="5" placeholder="Your Message" required></textarea>
                        <button type="submit" class="run-btn" style="width:100%; justify-content:center">Send Message</button>
                    </form>
                </div>
            `;
            $("cf").onsubmit = (e) => { e.preventDefault(); alert("Thanks Musab! Message sent successfully."); };
        }

        home();
    })();