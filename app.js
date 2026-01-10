const message = 'hello world';
console.log(message);

if (typeof window !== 'undefined' && typeof window.alert === 'function') {
  alert("uh-oh!");
} else {
  console.log("uh-oh! (alert skipped)");
}

console.log("here comes trouble");