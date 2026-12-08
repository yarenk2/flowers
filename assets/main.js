const products = [
  { id: 1, name: "Pastel Meadow Bouquet", category: "bouquets", price: "$45", Image:"assets/img/bouquet.jpg", desc: "Peonies, garden roses, and eucalyptus." },
  { id: 2, name: "Velvet Sunset Bouquet", category: "bouquets", price: "$52", Image:"assets/img/velvet.jpg", desc: "Warm terracotta dahlias and ranunculus." },
  { id: 3, name: "White Cascade Orchid", category: "orchids", price: "$65", Image:"assets/img/orchid.jpg", desc: "Double-stem Phalaenopsis in ceramic pot." },
  { id: 4, name: "Mini Jewel Orchid", category: "orchids", price: "$48", Image:"assets/img/jewelorchid.jpg", desc: "Velvety patterned foliage for desks." },
  { id: 5, name: "Forest Mist Terrarium", category: "terrariums", price: "$55", Image:"assets/img/forest-terrarium.jpg", desc: "Glass dome with cushion moss and fittonia." },
  { id: 6, name: "Desert Pebble Terrarium", category: "terrariums", price: "$42", Image:"assets/img/desert-terrarium.jpg", desc: "Low-maintenance succulent arrangement." }
];

const MAX_SLOTS = 5;
const registeredOrders = [];

function normalizeName(name) {
  return name.trim().toLowerCase();
}

function initIndexPage() {
  const catalogGrid = document.getElementById("catalogGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  const orderForm = document.getElementById("customOrderForm");
  const customerNameInput = document.getElementById("customerName");
  const categorySelect = document.getElementById("categorySelect");
  const giftNoteInput = document.getElementById("giftNote");
  const submitOrderBtn = document.getElementById("submitOrderBtn");
  const formFeedback = document.getElementById("formFeedback");
  const quotaBanner = document.getElementById("quotaBanner");
  const orderList = document.getElementById("orderList");
  const emptyState = document.getElementById("emptyState");

  if (!catalogGrid || filterButtons.length === 0 || !orderForm) return;

  function renderCatalog(filter = "all") {
    catalogGrid.innerHTML = "";

    const filtered = filter === "all"
      ? products
      : products.filter((item) => item.category === filter);

    filtered.forEach((product) => {
      const card = document.createElement("article");
      card.className = "card";

      card.innerHTML = `
        <div class="card-img"><img src="${product.Image}" alt="${product.name}" /></div>
        <div class="card-body">
          <div>
            <span class="badge">${product.category}</span>
            <h3 class="card-title">${product.name}</h3>
            <p class="card-desc">${product.desc}</p>
          </div>

          <div class="card-footer">
            <span class="price">${product.price}</span>
            <a href="#custom-order" class="btn btn-sm-order">Order</a>
          </div>
        </div>
      `;

      catalogGrid.appendChild(card);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCatalog(btn.dataset.filter);
    });
  });

  function setFeedback(message, type) {
    formFeedback.textContent = message;
    formFeedback.className = `feedback ${type}`;
  }

  function updateSlotsAndUI() {
    const remaining = MAX_SLOTS - registeredOrders.length;

    const slotsCountEl = document.getElementById("slotsCount");
    if (slotsCountEl) slotsCountEl.textContent = remaining;

    if (remaining === 0) {
      quotaBanner.classList.add("full");
      quotaBanner.innerHTML = "<span>Daily Custom Order Quota:</span><span>(0 left)</span>";
      submitOrderBtn.disabled = true;
      submitOrderBtn.textContent = "Orders Full";
    } else {
      quotaBanner.classList.remove("full");
      submitOrderBtn.disabled = false;
      submitOrderBtn.textContent = "Place Custom Order";
      quotaBanner.innerHTML = "<span>Available Daily Slots:</span><span id=\"slotsCount\">" + remaining + "</span>";
    }

    orderList.innerHTML = "";

    if (registeredOrders.length === 0) {
      emptyState.style.display = "block";
    } else {
      emptyState.style.display = "none";
      registeredOrders.forEach((order) => {
        const li = document.createElement("li");
        li.className = "order-item";

        const title = document.createElement("strong");
        title.textContent = order.name;

        const details = document.createElement("p");
        details.className = "muted";
        details.textContent = order.note
          ? `${order.item} — Note: "${order.note}"`
          : order.item;

        li.appendChild(title);
        li.appendChild(details);
        orderList.appendChild(li);
      });
    }
  }

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (registeredOrders.length >= MAX_SLOTS) {
      setFeedback("All daily custom order slots are full.", "error");
      return;
    }

    const trimmedName = customerNameInput.value.trim();
    if (!trimmedName) {
      setFeedback("Please enter a valid customer name (cannot be blank).", "error");
      return;
    }

    const normalizedNew = normalizeName(trimmedName);

    const isDuplicate = registeredOrders.some(
      (order) => normalizeName(order.name) === normalizedNew
    );

    if (isDuplicate) {
      setFeedback(`"${trimmedName}" already has an active custom order today.`, "warning");
      return;
    }

    registeredOrders.push({
      name: trimmedName,
      item: categorySelect.value,
      note: giftNoteInput.value.trim()
    });

    customerNameInput.value = "";
    giftNoteInput.value = "";
    setFeedback(`Custom order confirmed for ${trimmedName}!`, "success");
    updateSlotsAndUI();
  });

  renderCatalog();
  updateSlotsAndUI();
}

window.addEventListener("DOMContentLoaded", initIndexPage);
