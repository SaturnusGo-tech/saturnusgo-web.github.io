"use strict";

const api = (window.FALCON_FIXTURE_API_BASE || "/api").replace(/\/+$/, "");
const storageKey = "order-desk-test-session";
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const views = ["orders", "inventory", "customers", "audit"];
const statuses = ["draft", "reserved", "approved", "shipped", "delivered", "returned", "canceled"];
const warehouses = [{ value: "east", label: "East" }, { value: "west", label: "West" }];
const transitions = {
  draft: ["reserve", "cancel"],
  reserved: ["approve", "cancel"],
  approved: ["ship", "cancel"],
  shipped: ["deliver"],
  delivered: ["return"],
};
const actionLabels = {
  reserve: "Reserve stock",
  approve: "Approve credit",
  ship: "Ship order",
  deliver: "Mark delivered",
  cancel: "Cancel order",
  return: "Record return",
};
const outcomes = {
  reserve: "Stock reserved",
  approve: "Order approved",
  ship: "Order shipped",
  deliver: "Delivery recorded",
  cancel: "Order canceled",
  return: "Return recorded",
};

const $ = (id) => document.getElementById(id);
const workspace = $("workbench");
const screen = $("view");
const feedback = $("feedback");
let session = null;
let workspaceView = "orders";
let orderStatus = "";
let inventoryWarehouse = "";
let selectedOrderId = null;
let editingAction = null;
let busy = false;
let ambiguousAttempt;

const blankLine = () => ({ productId: "", quantity: "1" });
const blankOrder = () => ({ customerId: "", warehouse: "", lines: [blankLine()] });
let draft = blankOrder();

function node(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (value === true) el.setAttribute(name, "");
    else if (value !== false && value != null) el.setAttribute(name, String(value));
  }
  for (const child of children.flat(Infinity)) {
    if (child != null) el.append(child instanceof Node ? child : String(child));
  }
  return el;
}

function button(label, handler, props = {}) {
  const control = node("button", { type: "button", ...props }, label);
  if (handler) control.addEventListener("click", handler);
  return control;
}

function select(choices, props, current) {
  const control = node("select", props, choices.map(({ value, label }) => node("option", { value }, label)));
  control.value = current;
  return control;
}

function field(label, control) {
  return node("div", { class: "field" }, node("label", { for: control.id }, label), control);
}

function titleCase(value) {
  return typeof value === "string" && value.length ? value.charAt(0).toUpperCase() + value.slice(1) : "—";
}

function amount(cents) {
  return Number.isFinite(cents) ? money.format(cents / 100) : "—";
}

function customerName(customerId) {
  return session.customers.find((item) => item.id === customerId)?.name ?? customerId;
}

function productName(productId) {
  return session.products.find((item) => item.id === productId)?.name ?? productId;
}

function statusLabel(status) {
  return node("span", { class: "status", "data-status": status }, titleCase(status));
}

function showFeedback(message, tone = "info") {
  feedback.hidden = !message;
  feedback.dataset.tone = tone;
  feedback.textContent = message ?? "";
}

function setBusy(value) {
  busy = value;
  screen.setAttribute("aria-busy", String(value));
  document.querySelectorAll("main :is(button, input, select)").forEach((control) => {
    if (value && !control.disabled) {
      control.dataset.locked = "true";
      control.disabled = true;
    } else if (!value && control.dataset.locked === "true") {
      control.disabled = false;
      delete control.dataset.locked;
    }
  });
}

async function request(path, options = {}) {
  const { method = "GET", body, revision, idempotent } = options;
  const headers = { Accept: "application/json" };
  const encodedBody = body == null ? undefined : JSON.stringify(body);
  if (encodedBody != null) headers["Content-Type"] = "application/json";
  if (Number.isInteger(revision)) headers["If-Match"] = '"' + revision + '"';
  if (idempotent) {
    const signature = [method, path, encodedBody, revision].join(":");
    if (ambiguousAttempt?.signature !== signature) {
      ambiguousAttempt = { signature, key: crypto.randomUUID() };
    }
    headers["Idempotency-Key"] = ambiguousAttempt.key;
  }
  const response = await fetch(api + path, { method, headers, body: encodedBody, credentials: "omit", cache: "no-store" });
  const data = await response.json().catch(() => null);
  if (idempotent && response.status < 500) ambiguousAttempt = undefined;
  if (!response.ok || !data) {
    const error = new Error(data?.error?.message ?? "The API did not return a usable response.");
    error.status = response.status;
    error.code = data?.error?.code;
    throw error;
  }
  return data;
}

function sessionPath(snapshot = session) {
  return "/sessions/" + encodeURIComponent(snapshot.id);
}

function activeView() {
  const route = location.hash.slice(1);
  return views.includes(route) ? route : workspaceView;
}

function storeSession(sessionId) {
  try {
    if (sessionId) sessionStorage.setItem(storageKey, sessionId);
    else sessionStorage.removeItem(storageKey);
  } catch {
    // The session remains usable if the browser disables storage.
  }
}

function adopt(snapshot, reset = false) {
  session = snapshot;
  if (reset) {
    selectedOrderId = null;
    editingAction = null;
    orderStatus = "";
    inventoryWarehouse = "";
    draft = blankOrder();
    ambiguousAttempt = undefined;
    workspaceView = "orders";
    history.replaceState(null, "", "#orders");
  }
  storeSession(snapshot.id);
  $("session-gate").hidden = true;
  workspace.hidden = false;
  $("session-id").textContent = snapshot.id;
  $("session-revision").textContent = "Revision " + snapshot.revision;
  render();
}

async function task(message, work) {
  if (busy) return;
  setBusy(true);
  showFeedback(message);
  try {
    await work();
  } catch (error) {
    let hint = "";
    if (session && (error.status === 412 || error.code === "STALE_REVISION")) {
      try {
        adopt(await request(sessionPath()));
        hint = " The session was refreshed. Review the current state before retrying.";
      } catch {
        hint = " Refresh the session before retrying.";
      }
    }
    const explanation = error.status
      ? error.message + (error.code ? " (" + error.code + ")" : "")
      : "The warehouse API could not be reached. Try again.";
    showFeedback(explanation + hint, "error");
  } finally {
    setBusy(false);
  }
}

function startSession() {
  return task("Starting a test session…", async () => {
    adopt(await request("/sessions", { method: "POST", body: {} }), true);
    showFeedback("Test session started.", "success");
    $("view-title").focus();
  });
}

function openSession(id) {
  return task("Opening the test session…", async () => {
    adopt(await request("/sessions/" + encodeURIComponent(id)), true);
    showFeedback("Test session opened.", "success");
    $("view-title").focus();
  });
}

function table(label, columns, rows, emptyLabel) {
  if (!rows.length) return node("p", { class: "empty scroll-table" }, emptyLabel);
  return node("div", { class: "scroll-table", role: "region", "aria-label": label, tabindex: "0" },
    node("table", { "aria-label": label },
      node("thead", {}, node("tr", {}, columns.map((column) =>
        node("th", { scope: "col", class: column.number ? "number" : null }, column.label ?? column)))),
      node("tbody", {}, rows.map(({ cells, selected }) =>
        node("tr", { "data-selected": selected ? "true" : null }, cells.map((cell, index) =>
          node("td", { class: columns[index]?.number ? "number" : null }, cell)))))));
}

function heading(headingText, extra) {
  return node("div", { class: "section-heading" }, node("h1", { id: "view-title", tabindex: "-1" }, headingText), extra);
}

function render() {
  if (!session) return;
  workspaceView = activeView();
  workspace.querySelectorAll("[data-view]").forEach((link) => {
    if (link.dataset.view === workspaceView) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const renderView = { orders: renderOrders, inventory: renderInventory, customers: renderCustomers, audit: renderAudit };
  screen.replaceChildren(renderView[workspaceView]());
}

function renderOrders() {
  const filter = select([{ value: "", label: "All statuses" }, ...statuses.map((value) => ({ value, label: titleCase(value) }))],
    { id: "order-status" }, orderStatus);
  filter.addEventListener("change", () => {
    orderStatus = filter.value;
    render();
    $("order-status").focus();
  });
  const filterLabel = node("label", { class: "filter", for: filter.id }, "Status", filter);
  const records = [...session.orders].reverse().filter((order) => !orderStatus || order.status === orderStatus);
  const rows = records.map((order) => ({
    selected: selectedOrderId === order.id,
    cells: [
      button(order.id, () => {
        selectedOrderId = order.id;
        editingAction = null;
        showFeedback("");
        render();
        $("inspector-title").focus();
      }, { class: "table-id", "aria-current": selectedOrderId === order.id ? "true" : null }),
      customerName(order.customerId),
      titleCase(order.warehouse),
      statusLabel(order.status),
      amount(order.total),
    ],
  }));
  const selected = session.orders.find((order) => order.id === selectedOrderId);
  const addOrder = button("New order", () => {
    selectedOrderId = null;
    editingAction = null;
    showFeedback("");
    render();
    $("customer").focus();
  }, { class: selected ? "primary" : null });
  return node("div", {}, heading("Orders", node("div", { class: "inline" }, filterLabel, addOrder)),
    node("div", { class: "order-layout" },
      table("Orders", ["Order", "Customer", "Warehouse", "Status", { label: "Total", number: true }], rows,
        orderStatus ? "No orders match this status." : "No orders yet. Create a draft to begin."),
      node("section", { class: "order-inspector", "aria-labelledby": "inspector-title" },
        selected ? orderDetail(selected) : createForm())));
}

function lineFields(line, index, count) {
  const product = select([{ value: "", label: "Choose a product" }, ...session.products.map((product) =>
    ({ value: product.id, label: product.name + " (" + product.id + ") " + amount(product.price) }))],
    { id: "product-" + index, required: true }, line.productId);
  product.addEventListener("change", () => { line.productId = product.value; });
  const quantity = node("input", { id: "quantity-" + index, type: "number", min: 1, step: 1, required: true, value: line.quantity });
  quantity.addEventListener("input", () => { line.quantity = quantity.value; });
  const remove = count > 1 ? button("Remove", () => {
    draft.lines.splice(index, 1);
    render();
    $("product-" + Math.min(index, draft.lines.length - 1)).focus();
  }, { "aria-label": "Remove line " + (index + 1) }) : null;
  return node("fieldset", { class: "line-entry" }, node("legend", {}, "Line " + (index + 1)),
    node("div", { class: "field-row line-fields" }, field("Product", product), field("Quantity", quantity), remove));
}

function createForm() {
  const customers = session.customers.map((customer) => ({
    value: customer.id, label: customer.name + " (" + amount(customer.creditLimit) + " credit limit)",
  }));
  const customer = select([{ value: "", label: "Choose a customer" }, ...customers], { id: "customer", required: true }, draft.customerId);
  const warehouse = select([{ value: "", label: "Choose a warehouse" }, ...warehouses], { id: "warehouse", required: true }, draft.warehouse);
  customer.addEventListener("change", () => { draft.customerId = customer.value; });
  warehouse.addEventListener("change", () => { draft.warehouse = warehouse.value; });
  const form = node("form", { class: "form-stack", "aria-label": "New order" },
    node("h2", { id: "inspector-title", tabindex: "-1" }, "Create order"),
    node("div", { class: "field-row" }, field("Customer", customer), field("Warehouse", warehouse)),
    node("div", {}, draft.lines.map((line, index) => lineFields(line, index, draft.lines.length))),
    node("div", { class: "action-row" },
      button("Add line", () => {
        draft.lines.push(blankLine());
        render();
        $("product-" + (draft.lines.length - 1)).focus();
      }, { disabled: draft.lines.length >= session.products.length }),
      button("Create order", null, { type: "submit", class: "primary" })));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const payload = {
      customerId: draft.customerId,
      warehouse: draft.warehouse,
      lines: draft.lines.map(({ productId, quantity }) => ({ productId, quantity: Number(quantity) })),
    };
    void task("Creating the order…", async () => {
      const result = await request(sessionPath() + "/orders", {
        method: "POST", body: payload, revision: session.revision, idempotent: true,
      });
      draft = blankOrder();
      orderStatus = "";
      selectedOrderId = result.order.id;
      adopt(result.session);
      showFeedback("Draft " + result.order.id + " created.", "success");
      $("inspector-title")?.focus();
    });
  });
  return form;
}

function orderDetail(order) {
  const facts = [
    ["Customer", customerName(order.customerId)],
    ["Warehouse", titleCase(order.warehouse)],
    ["Status", statusLabel(order.status)],
    ["Order total", amount(order.total)],
    ["Refund total", amount(order.refundTotal ?? 0)],
  ];
  const rows = order.lines.map((line) => ({
    cells: [productName(line.productId), line.quantity, amount(line.unitPrice), line.returnedQty ?? 0],
  }));
  const actions = transitions[order.status] ?? [];
  const controls = actions.map((action) => button(actionLabels[action], () => {
    if (action === "return" || action === "cancel") {
      editingAction = action;
      showFeedback("");
      render();
      $("action-form").querySelector("input")?.focus();
    } else {
      void act(order.id, { action });
    }
  }, { class: action === actions[0] ? "primary" : action === "cancel" ? "secondary-danger" : null }));
  return node("div", {},
    node("h2", { class: "panel-heading", id: "inspector-title", tabindex: "-1" }, order.id),
    node("dl", { class: "order-facts" }, facts.map(([label, value]) =>
      node("div", {}, node("dt", {}, label), node("dd", {}, value)))),
    table("Order lines", ["Product", { label: "Qty", number: true },
      { label: "Unit price", number: true }, { label: "Returned", number: true }], rows, "No order lines."),
    controls.length ? node("div", { class: "action-row" }, controls) : null,
    editingAction && actions.includes(editingAction) ? actionForm(order, editingAction) : null);
}

function actionForm(order, action) {
  const returning = action === "return";
  const headingText = returning ? "Return quantities" : "Cancel this order";
  const quantities = returning ? order.lines
    .filter((line) => line.quantity > (line.returnedQty ?? 0))
    .map((line, index) => {
      const max = line.quantity - (line.returnedQty ?? 0);
      const input = node("input", { id: "return-" + index, type: "number", min: 0, max, step: 1, value: 0,
        "aria-describedby": "return-limit-" + index });
      input.addEventListener("input", () => quantities[0]?.input.setCustomValidity(""));
      return { line, input, index, max };
    }) : [];
  const reason = node("input", { id: "action-reason", type: "text", maxlength: 240 });
  const confirm = returning ? "Confirm return" : "Confirm cancellation";
  const form = node("form", { id: "action-form", class: "form-stack return-form", "aria-label": headingText },
    node("h3", {}, headingText),
    quantities.map(({ line, input, index, max }) => node("div", {},
      field(productName(line.productId) + " return quantity", input),
      node("small", { id: "return-limit-" + index, class: "quiet" }, max + " available to return"))),
    field(returning ? "Return reason (optional)" : "Cancellation reason (optional)", reason),
    node("div", { class: "action-row" }, button(confirm, null, { type: "submit", class: "primary" }),
      button("Go back", () => {
        editingAction = null;
        render();
        $("inspector-title").focus();
      })));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const lines = quantities.map(({ line, input }) => ({ productId: line.productId, quantity: Number(input.value) }))
      .filter(({ quantity }) => quantity > 0);
    if (returning && !lines.length) {
      quantities[0]?.input.setCustomValidity("Enter at least one return quantity.");
      quantities[0]?.input.reportValidity();
      return;
    }
    void act(order.id, { action, ...(returning ? { lines } : {}), ...(reason.value.trim() ? { reason: reason.value.trim() } : {}) });
  });
  return form;
}

function act(orderId, body) {
  return task("Applying the order action…", async () => {
    const result = await request(sessionPath() + "/orders/" + encodeURIComponent(orderId) + "/actions", {
      method: "POST", body, revision: session.revision, idempotent: true,
    });
    editingAction = null;
    adopt(result.session);
    showFeedback(outcomes[body.action] + " for " + orderId + ".", "success");
    $("inspector-title")?.focus();
  });
}

function renderInventory() {
  const filter = select([{ value: "", label: "All warehouses" }, ...warehouses], { id: "inventory-warehouse" }, inventoryWarehouse);
  filter.addEventListener("change", () => {
    inventoryWarehouse = filter.value;
    render();
    $("inventory-warehouse").focus();
  });
  const rows = session.inventory.filter((item) => !inventoryWarehouse || item.warehouse === inventoryWarehouse)
    .map((item) => ({ cells: [
      titleCase(item.warehouse), productName(item.productId), item.productId,
      item.onHand, item.reserved, item.onHand - item.reserved,
    ] }));
  return node("div", {}, heading("Inventory", node("label", { class: "filter", for: filter.id }, "Warehouse", filter)),
    table("Warehouse inventory", ["Warehouse", "Product", "SKU", { label: "On hand", number: true },
      { label: "Reserved", number: true }, { label: "Available", number: true }], rows, "No products in this warehouse."));
}

function renderCustomers() {
  const usingCredit = new Set(["approved", "shipped", "delivered"]);
  const rows = session.customers.map((customer) => {
    const exposure = session.orders.filter((order) => order.customerId === customer.id && usingCredit.has(order.status))
      .reduce((total, order) => total + order.total - (order.refundTotal ?? 0), 0);
    return { cells: [customer.name, customer.id, amount(customer.creditLimit),
      amount(exposure), amount(customer.creditLimit - exposure)] };
  });
  return node("div", {}, heading("Customers"),
    table("Customer credit", ["Customer", "Account ID", { label: "Credit limit", number: true },
      { label: "Credit exposure", number: true }, { label: "Available credit", number: true }], rows, "No customer accounts."));
}

function renderAudit() {
  const rows = [...session.events].reverse().map((event) => ({
    cells: [event.id, event.orderId, titleCase(event.action), titleCase(event.fromStatus), titleCase(event.toStatus),
      node("time", { datetime: event.at }, event.at)],
  }));
  return node("div", {}, heading("Audit log"), table("Order audit log",
    ["Event", "Order", "Action", "Previous status", "New status", "Time (UTC)"], rows,
    "No events yet. Create an order to start the audit log."));
}

$("start-session").addEventListener("click", startSession);
$("new-session").addEventListener("click", startSession);
$("join-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const id = $("session-input").value.trim();
  if (id) void openSession(id);
});
$("refresh-session").addEventListener("click", () => {
  void task("Refreshing the test session…", async () => {
    adopt(await request(sessionPath()));
    showFeedback("Test session refreshed.", "success");
    $("refresh-session").focus();
  });
});
$("copy-session").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(session.id);
    showFeedback("Session ID copied.", "success");
  } catch {
    showFeedback("Copy the visible session ID from the session bar.", "info");
  }
});
window.addEventListener("hashchange", () => {
  if (workspaceView !== activeView()) {
    showFeedback("");
    render();
  }
});

try {
  const savedSessionId = sessionStorage.getItem(storageKey);
  if (savedSessionId) {
    void task("Restoring the test session…", async () => {
      try {
        adopt(await request("/sessions/" + encodeURIComponent(savedSessionId)));
        showFeedback("");
      } catch (error) {
        if (error.status === 404 || error.status === 410) storeSession(null);
        throw error;
      }
    });
  }
} catch {
  // A session can still be started when sessionStorage is unavailable.
}
