const priceInput =
    document.getElementById("price");

const discountInput =
    document.getElementById("discount");

const discountAmount =
    document.getElementById("discountAmount");

const finalPrice =
    document.getElementById("finalPrice");

function formatInput() {

    const numbers =
        priceInput.value.replace(/\D/g, "");

    if (!numbers) {

        priceInput.value = "";

        return;
    }

    priceInput.value =
        Number(numbers)
            .toLocaleString("tr-TR");
}

function formatMoney(value) {

    return new Intl.NumberFormat(
        "tr-TR",
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    ).format(value) + " TL";
}

function calculate() {

    const price =
        Number(
            priceInput.value
                .replace(/\./g, "")
        );

    const discount =
        Number(
            discountInput.value
        );

    if (
        !price ||
        isNaN(discount)
    ) {

        alert(
            "Lütfen tüm alanları doldurun."
        );

        return;
    }

    if (
        discount < 0 ||
        discount > 100
    ) {

        alert(
            "İndirim 0 ile 100 arasında olmalıdır."
        );

        return;
    }

    const discountValue =
        price * discount / 100;

    const discountedPrice =
        price - discountValue;

    discountAmount.textContent =
        formatMoney(discountValue);

    finalPrice.textContent =
        formatMoney(discountedPrice);
}

function clearFields() {

    priceInput.value = "";

    discountInput.value = "";

    discountAmount.textContent =
        "0,00 TL";

    finalPrice.textContent =
        "0,00 TL";
}

priceInput.addEventListener(
    "input",
    formatInput
);

document.querySelectorAll(
        ".quick-buttons button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            () => {

                discountInput.value =
                    button.dataset.value;
            }
        );
    });

document
    .getElementById(
        "calculateBtn"
    )
    .addEventListener(
        "click",
        calculate
    );

document
    .getElementById(
        "clearBtn"
    )
    .addEventListener(
        "click",
        clearFields
    );

discountInput.addEventListener(
    "keydown",
    event => {

        if (
            event.key === "Enter"
        ) {

            calculate();
        }
    }
);