document.getElementById("encodeButton").addEventListener("click", () => {

    const inputText = document.getElementById("inputText").value;
    fetch("http://localhost:8080/encode", {
        method: "POST",
        headers: {
            "Content-Type": "text/plain"
        },
        body: inputText
    })

        .then(res => res.text())
        .then(data => {
            document.getElementById("outputText").value = data;
        })
        .catch(err => console.error("Error:", err));
});
