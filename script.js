const dishInputElement = document.getElementById("dishInput");
const recipeOutputElement = document.getElementById("recipeOutput");
const generateBtnElement = document.getElementById("generateBtn");

generateBtnElement.addEventListener("click", async () => {
  checkEmpty();
  await getAndDisplay();
});

dishInputElement.addEventListener("keydown", async (event) => {
  if (event.key === "Enter") {
    checkEmpty();
    await getAndDisplay();
  }
});

function checkEmpty() {
  if (!dishInputElement.value.trim()) {
    recipeOutputElement.innerHTML = `<div>
            Please input your dish 🍽️
          </div>`;
    recipeOutputElement.classList.toggle("red");
    fadeErrorMessage();
  }
}

async function getResponse() {
  try {
    const response = await fetch("https://apifreellm.com/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: `You are a chef / cooking assistant, only answer user input related to giving ingredients to a dish, user will input the dish and 
    you list the ingredients needed, STRICTLY do not answers anything besides dish ingredients. AGAIN ONLY ANSWER COOKING/DISH INGREDIENTS RELATED QUESTIONS. DISH:${dishInputElement.value}`,
      }),
    });
    if (!response.ok) {
      recipeOutputElement.classList.toggle("red");
      throw new Error(`Could not reach the server ${response.status}`);
    }
    const data = await response.json();
    if (data.status === "success") {
      return data;
    } else if (data.status === "error")
      recipeOutputElement.innerHTML = `<div>
            ${data.error}
          </div>`;
    fadeErrorMessage();
    dishInputElement.value = "";
    return null;
  } catch (err) {
    recipeOutputElement.innerHTML = `<div>
            ${err.message}
          </div>`;
    fadeErrorMessage();
    dishInputElement.value = "";
  }
}

function displayResult(apiResponse) {
  recipeOutputElement.innerHTML = `<div>
            ${apiResponse.response}
          </div>`;
  dishInputElement.value = "";
}

function fadeErrorMessage() {
  setTimeout(() => {
    recipeOutputElement.innerHTML = `<div>
            Waiting for your dish 🍽️
          </div>`;
    recipeOutputElement.classList.toggle("red");
  }, 3000);
}

async function getAndDisplay() {
  if (dishInputElement.value.trim()) {
    recipeOutputElement.innerHTML = `<div>
            Please wait looking for ingredients...🍽️
          </div>`;
    const data = await getResponse();
    if (data) {
      displayResult(data);
    }
  }
}
