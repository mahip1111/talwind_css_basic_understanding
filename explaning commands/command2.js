// npm install -D tailwindcss @tailwindcss/cli
// 🔹 Ye command kya karta hai?
// 1. npm install

// 👉 npm (Node Package Manager) se packages download karta hai
// 👉 aur unhe tumhare project me add karta hai

// 2. -D (ya --save-dev)

// 👉 iska matlab: dev dependency

// ✔️ Ye packages sirf development ke time use honge
// ❌ production (final website) me nahi jayenge

// 👉 Example:

// Tailwind sirf CSS banane ke liye use hota hai
// User ko final sirf compiled CSS milta hai
// 3. tailwindcss

// 👉 ye actual Tailwind CSS framework hai
// 👉 ye tumhe classes deta hai jaise:

// text-center bg-blue-500 p-4
// 4. @tailwindcss/cli

// 👉 ye command line tool hai
// 👉 iska kaam:

// tumhari CSS ko process karna
// classes scan karna
// final CSS generate karna

// 👉 isi se tum ye command run karte ho:

// npx @tailwindcss/cli -i input.css -o output.css --watch
// 🔥 Simple analogy

// Socho:

// tailwindcss = ingredients 🍜
// @tailwindcss/cli = chef 👨‍🍳 (jo khana bana raha hai)
// npm install = ingredients + chef ko ghar me bulana
// 🔹 Final ek line me

// 👉 Ye command Tailwind aur uska CLI tool install karta hai, jo tumhare project ke liye CSS generate karega (sirf development ke liye).