const bell = document.getElementById("bell");
console.log("script Started");
const count = 0;
bell.addEventListener("click", function() {
    console.log("bell clicked");
    count++;
    console.log(count);
});
console.log("script Ended");