const translateBtn = document.getElementById("translateBtn");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const fromLang = document.getElementById("fromLang");
const toLang = document.getElementById("toLang");



translateBtn.addEventListener("click", () => translateText());

async function translateText() {

    const from = fromLang.value.trim();
    const to = toLang.value.trim();
    const text = inputText.value.trim();

    if (!from || !to || !text) {
        alert("please fill in all fields");
        return;
    }

  const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/text';

    const options = {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "X-RapidAPI-Key": 'fe7de5b27fmsh7b8166eb6d0e168p11e3d9jsn0c24e2d322e6',
            "X-RapidAPI-Host": 'google-translate113.p.rapidapi.com',
        },
        body: JSON.stringify({
            from: from,
            to: to,
            text: text
        })
    };

    try {
        const response = await fetch(url, options);
        console.log(response)
        const data = await response.json();
        console.log(data)


        
        outputText.textContent = data.trans;

    } catch (error) {
        outputText.textContent = "Translation failed. Please try again.";
        console.error(error);
    }

}