const API = "";
const selectedSizes = {};

function titleCase(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function getSizeEntries(item) {
    return Object.entries(item.sizes || {}).filter(([, sizeData]) => {
        return sizeData && Number.isFinite(sizeData.price);
    });
}

function getDefaultSize(sizeEntries) {
    const preferred = sizeEntries.find(([sizeName]) => sizeName === "medium");
    if (preferred) return preferred[0];
    return sizeEntries.length > 0 ? sizeEntries[0][0] : "";
}

async function loadMenu() {
    const container = document.getElementById("menu-list");
    try {
        const res = await fetch(`${API}/api/menu`);
        const data = await res.json();
        container.innerHTML = "";

        data.items.forEach((item) => {
            const sizeEntries = getSizeEntries(item);
            const defaultSize = getDefaultSize(sizeEntries);
            const existingSize = selectedSizes[item.id];
            const hasExistingSize = sizeEntries.some(([sizeName]) => sizeName === existingSize);
            selectedSizes[item.id] = hasExistingSize ? existingSize : defaultSize;

            const card = document.createElement("div");
            card.className = "menu-card";
            card.innerHTML = `
                <h3>${item.name}</h3>
                <p class="description">${item.description}</p>
                <p class="price">Price: <span class="selected-price">$0.00</span></p>
                <div class="order-controls">
                    <label class="size-field">
                        Size
                        <select class="size-select">
                            ${sizeEntries
                                .map(
                                    ([sizeName, sizeData]) =>
                                        `<option value="${sizeName}">${titleCase(sizeName)} ($${sizeData.price.toFixed(2)})</option>`
                                )
                                .join("")}
                        </select>
                    </label>
                    <button class="order-btn">Order</button>
                </div>
            `;

            const priceEl = card.querySelector(".selected-price");
            const sizeSelect = card.querySelector(".size-select");
            const orderButton = card.querySelector(".order-btn");

            const syncSelection = () => {
                const selectedSize = sizeSelect.value;
                selectedSizes[item.id] = selectedSize;

                const selectedSizeData = item.sizes[selectedSize];
                if (!selectedSizeData || !Number.isFinite(selectedSizeData.price)) {
                    priceEl.textContent = "—";
                    orderButton.textContent = "Order";
                    orderButton.disabled = true;
                    return;
                }

                priceEl.textContent = `$${selectedSizeData.price.toFixed(2)}`;
                orderButton.textContent = `Order (${titleCase(selectedSize)})`;
                orderButton.disabled = false;
            };

            sizeSelect.value = selectedSizes[item.id];
            sizeSelect.addEventListener("change", syncSelection);
            orderButton.addEventListener("click", () => {
                placeOrder(item.id, selectedSizes[item.id]);
            });
            syncSelection();

            container.appendChild(card);
        });
    } catch (err) {
        container.innerHTML = `<p class="empty-state">Failed to load menu.</p>`;
    }
}

async function placeOrder(itemId, size) {
    if (!size) {
        alert("Please choose a valid size before placing your order.");
        return;
    }

    try {
        const res = await fetch(`${API}/api/orders`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ item_id: itemId, size }),
        });
        if (!res.ok) throw new Error("Order failed");
        await loadOrders();
    } catch (err) {
        alert("Failed to place order: " + err.message);
    }
}

async function cancelOrder(orderId) {
    try {
        const res = await fetch(`${API}/api/orders/${orderId}`, {
            method: "DELETE",
        });
        if (!res.ok) throw new Error("Cancel failed");
        await loadOrders();
    } catch (err) {
        alert("Failed to cancel order: " + err.message);
    }
}

async function loadOrders() {
    const container = document.getElementById("orders-list");
    try {
        const res = await fetch(`${API}/api/orders`);
        const data = await res.json();

        if (data.orders.length === 0) {
            container.innerHTML = `<p class="empty-state">No orders yet. Pick a drink from the menu!</p>`;
            return;
        }

        container.innerHTML = "";
        data.orders.forEach((order) => {
            const div = document.createElement("div");
            div.className = "order-item";
            div.innerHTML = `
                <div class="order-info">
                    <span class="order-id">#${order.order_id}</span>
                    <span class="order-items">${order.items.join(", ")}</span>
                    <span class="order-price">$${order.total_price.toFixed(2)}</span>
                </div>
                <span class="order-status">${order.status}</span>
                ${
                    order.status === "pending"
                        ? `<button class="cancel-btn" onclick="cancelOrder(${order.order_id})">Cancel</button>`
                        : ""
                }
            `;
            container.appendChild(div);
        });
    } catch (err) {
        container.innerHTML = `<p class="empty-state">Failed to load orders.</p>`;
    }
}

// Load on page ready
document.addEventListener("DOMContentLoaded", () => {
    loadMenu();
    loadOrders();
});
