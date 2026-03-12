const form = document.querySelector("form");
const amount = document.getElementById("amount");
const expense = document.getElementById("expense");
const category = document.getElementById("category");
const expenseQuantity = document.querySelector("aside header p span");
const expenseList = document.querySelector("ul");
const expensesTotal = document.querySelector("aside header h2");

expense.oninput = () => {
  expense.value = expense.value.replace(/[^\p{L}\s]/gu, "");
};

amount.oninput = () => {
  let value = amount.value.replace(/\D/g, "");
  value = Number(value) / 100;

  amount.value = formatCurrencyBRL(value);
};

function formatCurrencyBRL(value) {
  value = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
  return value;
}

form.onsubmit = (event) => {
  event.preventDefault();

  const newExpense = {
    id: new Date().getTime(),
    expense: expense.value,
    category_id: category.value,
    category_name: category.options[category.selectedIndex].text,
    amount: amount.value,
    create_at: new Date(),
  };
  expenseAdd(newExpense);
};

function expenseAdd(newExpense) {
  try {
    const expenseItem = document.createElement("li");
    expenseItem.classList.add("expense");

    //add as infos nos items

    const expenseIcon = document.createElement("img");
    expenseIcon.setAttribute("src", `img/${newExpense.category_id}.svg`);
    expenseIcon.setAttribute("alt", newExpense.category_name);

    //criando info despesa

    const expenseInfo = document.createElement("div");
    expenseInfo.classList.add("expense-info");

    const expenseName = document.createElement("strong");
    expenseName.textContent = newExpense.expense;

    const expenseCategory = document.createElement("span");
    expenseCategory.textContent = newExpense.category_name;

    expenseInfo.append(expenseName, expenseCategory);

    const expenseAmount = document.createElement("span");
    expenseAmount.classList.add("expense-amount");
    expenseAmount.innerHTML = `<small>R$</small>${newExpense.amount.toUpperCase().replace("R$", "")}`;

    const removeIcon = document.createElement("img");
    removeIcon.classList.add("remove-icon");
    removeIcon.setAttribute("src", "img/remove.svg");
    removeIcon.setAttribute("alt", "remover");

    expenseItem.append(expenseIcon, expenseInfo, expenseAmount, removeIcon);

    expenseList.append(expenseItem);

    //atualiza os totais
    formClear();
    updateTotals();

    expenseList.addEventListener("click", function (event) {
      if (event.target.classList.contains("remove-icon")) {
        const item = event.target.closest(".expense");
        item.remove();
      }
      updateTotals();
    });

    function formClear() {
      expense.value = "";
      amount.value = "";
      category.value = "";

      expense.focus();
    }

    ///////////////////////////
  } catch (error) {
    alert("Não foi possivel atualizar a lista de despesas. :(");
    console.log(error.message);
  }
}

function updateTotals() {
  try {
    const items = expenseList.children;
    expenseQuantity.textContent = `${items.length} ${items.length > 1 ? "Despesas" : "Despesa"}`;

    let total = 0;

    for (let item = 0; item < items.length; item++) {
      const itemAmount = items[item].querySelector(".expense-amount");

      let value = itemAmount.textContent
        .replace(/[^\d,]/g, "")
        .replace(",", ".");

      value = parseFloat(value);

      if (isNaN(value)) {
        return alert(
          "Não foi possivel calcular o total. O valor não parece ser um número",
        );
      }
      total += Number(value);
    }
    //criando span para add o R$ formatado

    const symbolBRL = document.createElement("small");
    symbolBRL.textContent = "R$";

    total = formatCurrencyBRL(total).toUpperCase().replace("R$", "");

    expensesTotal.innerHTML = "";

    expensesTotal.append(symbolBRL, total);
  } catch (error) {
    console.log(error.message);
    alert("Não foi possivel exibir os totais. :(");
  }
}
