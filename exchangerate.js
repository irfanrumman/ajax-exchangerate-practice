async function getRate() {
  const amount = document.getElementById("amountbdt").value;
  const currency = document.getElementById("currency").value;
  const apiUrl = `https://api.exchangerate-api.com/v4/latest/${currency}`;
  const currentData = await axios.get(apiUrl);
  document.getElementById("date").innerHTML = `${currentData.data.date}`;
  const conversionRate = currentData.data.rates.BDT;
  let total = "";
  if (amount < 0 || isNaN(amount) || amount.trim() === "") {
    total = "Please, Enter A Valid Number.";
  } else {
    total = amount * conversionRate;
  }
  const totalAmount = (document.getElementById("totalamount").innerHTML =
    total);
}

const btn = document.getElementById("btn");
btn.addEventListener("click", getRate);

// setInterval(getDogImage, 5000);
