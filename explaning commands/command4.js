// 🔧 Command:
// npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
// 🧠 Breakdown (step by step)
// 👉 npx @tailwindcss/cli
// Tailwind ka CLI tool run kar raha hai
// Global install ki zarurat nahi
// 👉 -i ./src/input.css
// input file bata raha hai
// Yaha tu likhta hai:
// @tailwind base;
// @tailwind components;
// @tailwind utilities;

// 👉 Ye actual Tailwind instructions hain

// 👉 -o ./src/output.css
// output file jaha final CSS banega
// Isme:
// sari Tailwind classes generate hoti hain
// browser-ready CSS milta hai

// 👉 Tu HTML me isi file ko link karega

// 👉 --watch
// Ye auto mode hai 👀
// Jab bhi tu HTML ya CSS change karega:
// 👉 Tailwind automatically rebuild karega
// 🔁 Flow samajh
// input.css  →  Tailwind process  →  output.css
//    (commands)                    (final CSS)
// 📄 Real Example
// input.css
// @tailwind base;
// @tailwind components;
// @tailwind utilities;
// output.css (auto generate)

// 👉 Huge file hoti hai jisme:

// .flex {}
// .bg-red-500 {}
// .text-center {}

// sab ready milta hai

// 💡 Simple samajh

// 👉 Ye command:

// "Tailwind ko bol raha hai — meri CSS lo, process karo, aur final CSS bana ke dete raho (live)"

// 🔥 One-line summary

// 👉 Ye Tailwind compiler + live watcher hai



// ABOUT THE WATCH:

// watch wala ma samja nahi wo kya hai 

// Samajh le --watch sabse useful cheez hai Tailwind me 👇

// 👀 --watch kya hota hai?

// 👉 Ye continuous monitoring mode hai

// Matlab:

// Tailwind tera project dekhte rahega aur jaise hi tu change karega, wo automatically CSS update kar dega

// 🔄 Without --watch

// Tu command chalata hai:

// npx @tailwindcss/cli -i input.css -o output.css

// 👉 Ye sirf ek baar CSS banata hai

// Agar tu HTML ya CSS change kare:
// ❌ kuch update nahi hoga
// ❌ tujhe fir se command run karni padegi

// ⚡ With --watch
// npx @tailwindcss/cli -i input.css -o output.css --watch

// 👉 Ab kya hoga:

// Tu HTML me likhe:
// <div class="bg-red-500"></div>
// Save kare 💾

// 👉 Turant:

// Tailwind detect karega change
// output.css update ho jayega
// 🎯 Real life example

// Soch:

// Tu ek YouTube live stream dekh raha hai 📺

// 👉 --watch = live stream
// 👉 bina watch = recorded video

// 🧠 Simple samajh
// --watch = auto update ON
// no watch = manual update
// 🔥 Important tip

// 👉 Jab tu project bana raha hai → always use --watch
// 👉 Jab build complete ho jaye → ek final build without watch

// 💡 One line

// 👉 --watch Tailwind ko bolta hai: "bhai changes dekhte rehna aur CSS automatically update karte rehna"