const STORAGE_KEY = "hardware-inventory-assets";
const STORAGE_VERSION_KEY = "hardware-inventory-version";
const STORAGE_VERSION = "2";

const seedAssets = [
  {
    id: "seed-1",
    assetTag: "LAP-001",
    name: "ThinkPad X1 Carbon",
    category: "Laptop",
    status: "Assigned",
    manufacturer: "Lenovo",
    model: "Gen 11",
    serial: "PF-8X2M1",
    assignedTo: "Alex Morgan",
    location: "Head Office",
    condition: "Excellent",
    purchaseDate: "2025-02-10",
    purchaseCost: "1899",
    notes: "",
  },
  {
    id: "seed-2",
    assetTag: "MON-014",
    name: "Dell UltraSharp 27",
    category: "Monitor",
    status: "Available",
    manufacturer: "Dell",
    model: "U2723QE",
    serial: "CN-0D4H",
    assignedTo: "",
    location: "Storage Room",
    condition: "Good",
    purchaseDate: "2024-08-15",
    purchaseCost: "648",
    notes: "",
  },
  {
    id: "seed-3",
    assetTag: "NET-008",
    name: "Cisco Business Switch",
    category: "Network",
    status: "In Repair",
    manufacturer: "Cisco",
    model: "CBS350-24P",
    serial: "FCW2141A0LP",
    assignedTo: "",
    location: "Server Room",
    condition: "Fair",
    purchaseDate: "2023-05-22",
    purchaseCost: "1120",
    notes: "Port 18 intermittent",
  },
  {
    id: "seed-4",
    assetTag: "PRN-002",
    name: "HP LaserJet Pro MFP",
    category: "Printer",
    status: "Available",
    manufacturer: "HP",
    model: "M428fdw",
    serial: "CNB1P12345",
    assignedTo: "",
    location: "Finance",
    condition: "Good",
    purchaseDate: "2024-04-12",
    purchaseCost: "598",
    notes: "Shared finance printer",
  },
  {
    id: "seed-5",
    assetTag: "PRN-005",
    name: "Canon imageRUNNER Copier",
    category: "Printer",
    status: "Assigned",
    manufacturer: "Canon",
    model: "C3326i",
    serial: "2XR12345",
    assignedTo: "Office Services",
    location: "Reception",
    condition: "Excellent",
    purchaseDate: "2025-01-18",
    purchaseCost: "2460",
    notes: "Copier, scanner, and duplex printer",
  },
  {
    id: "seed-6",
    assetTag: "SCN-003",
    name: "Epson WorkForce Scanner",
    category: "Scanner",
    status: "Available",
    manufacturer: "Epson",
    model: "ES-500WR",
    serial: "X8Y012345",
    assignedTo: "",
    location: "IT Storage",
    condition: "Good",
    purchaseDate: "2024-06-09",
    purchaseCost: "460",
    notes: "Wireless document scanner",
  },
  {
    id: "seed-7",
    assetTag: "PRJ-001",
    name: "Epson PowerLite Projector",
    category: "Projector",
    status: "Available",
    manufacturer: "Epson",
    model: "EB-X49",
    serial: "X4KZ012345",
    assignedTo: "",
    location: "Meeting Room 1",
    condition: "Excellent",
    purchaseDate: "2025-03-02",
    purchaseCost: "895",
    notes: "HDMI and wireless presentation support",
  },
  {
    id: "seed-8",
    assetTag: "CON-002",
    name: "Logitech Rally Conference Camera",
    category: "Conference Equipment",
    status: "Assigned",
    manufacturer: "Logitech",
    model: "Rally",
    serial: "2417LZ0A12",
    assignedTo: "Meeting Room 2",
    location: "Meeting Room 2",
    condition: "Excellent",
    purchaseDate: "2025-05-11",
    purchaseCost: "1249",
    notes: "Camera, speakerphone, and tabletop control",
  },
  {
    id: "seed-9",
    assetTag: "AUD-004",
    name: "Poly Studio Speakerphone",
    category: "Conference Equipment",
    status: "Available",
    manufacturer: "Poly",
    model: "Studio P15",
    serial: "8W21123ABC",
    assignedTo: "",
    location: "IT Storage",
    condition: "Good",
    purchaseDate: "2024-11-22",
    purchaseCost: "420",
    notes: "Portable USB conference speaker",
  },
  {
    id: "seed-10",
    assetTag: "UPS-006",
    name: "APC Smart-UPS",
    category: "UPS",
    status: "Assigned",
    manufacturer: "APC",
    model: "SMT1500RM2U",
    serial: "AS224123456",
    assignedTo: "Server Rack",
    location: "Server Room",
    condition: "Good",
    purchaseDate: "2023-12-04",
    purchaseCost: "780",
    notes: "Rack-mounted network UPS",
  },
  {
    id: "seed-11",
    assetTag: "DOC-007",
    name: "Dell Thunderbolt Dock",
    category: "Docking Station",
    status: "Available",
    manufacturer: "Dell",
    model: "WD22TB4",
    serial: "CN-0Y5K8",
    assignedTo: "",
    location: "IT Storage",
    condition: "Excellent",
    purchaseDate: "2025-07-14",
    purchaseCost: "289",
    notes: "Dual display and USB-C docking",
  },
  {
    id: "seed-12",
    assetTag: "TAB-004",
    name: "Samsung Galaxy Tab",
    category: "Tablet",
    status: "Assigned",
    manufacturer: "Samsung",
    model: "Galaxy Tab S9",
    serial: "R52X1234ABC",
    assignedTo: "Sales Team",
    location: "Sales",
    condition: "Excellent",
    purchaseDate: "2025-06-20",
    purchaseCost: "799",
    notes: "Client presentation tablet",
  },
  {
    id: "seed-13",
    assetTag: "PHO-009",
    name: "Apple iPhone 15",
    category: "Phone",
    status: "Assigned",
    manufacturer: "Apple",
    model: "iPhone 15",
    serial: "F2LQ12345ABC",
    assignedTo: "Jordan Lee",
    location: "Head Office",
    condition: "Good",
    purchaseDate: "2024-10-03",
    purchaseCost: "999",
    notes: "Company mobile phone",
  },
  {
    id: "seed-14",
    assetTag: "STO-003",
    name: "Synology NAS",
    category: "Storage",
    status: "Assigned",
    manufacturer: "Synology",
    model: "DS923+",
    serial: "2210P123456",
    assignedTo: "IT Department",
    location: "Server Room",
    condition: "Excellent",
    purchaseDate: "2025-02-25",
    purchaseCost: "1120",
    notes: "Department backup and shared storage",
  },
  {
    id: "seed-15",
    assetTag: "SRV-002",
    name: "Dell PowerEdge Server",
    category: "Server",
    status: "Assigned",
    manufacturer: "Dell",
    model: "R650",
    serial: "J7K1234",
    assignedTo: "IT Department",
    location: "Server Room",
    condition: "Good",
    purchaseDate: "2023-08-17",
    purchaseCost: "5400",
    notes: "Virtualization host",
  },
  {
    id: "seed-16",
    assetTag: "CAM-002",
    name: "Canon EOS Webcam",
    category: "Camera",
    status: "Available",
    manufacturer: "Canon",
    model: "EOS R50",
    serial: "0123456789",
    assignedTo: "",
    location: "Marketing",
    condition: "Excellent",
    purchaseDate: "2025-08-08",
    purchaseCost: "760",
    notes: "Marketing and video production camera",
  },
  {
    id: "seed-17",
    assetTag: "AUD-008",
    name: "Jabra Evolve Headset",
    category: "Audio",
    status: "Available",
    manufacturer: "Jabra",
    model: "Evolve2 65",
    serial: "JAB123456789",
    assignedTo: "",
    location: "IT Storage",
    condition: "Good",
    purchaseDate: "2024-09-19",
    purchaseCost: "235",
    notes: "USB and Bluetooth office headset",
  },
  {
    id: "seed-18",
    assetTag: "PER-011",
    name: "Microsoft Wireless Keyboard and Mouse",
    category: "Peripheral",
    status: "Available",
    manufacturer: "Microsoft",
    model: "Designer Compact",
    serial: "MS-KEY-123",
    assignedTo: "",
    location: "IT Storage",
    condition: "Good",
    purchaseDate: "2024-03-30",
    purchaseCost: "120",
    notes: "Wireless keyboard and mouse set",
  },
];

const elements = {
  body: document.querySelector("#inventory-body"),
  empty: document.querySelector("#empty-state"),
  summary: document.querySelector("#result-summary"),
  search: document.querySelector("#search-input"),
  statusFilter: document.querySelector("#status-filter"),
  categoryFilter: document.querySelector("#category-filter"),
  conditionFilter: document.querySelector("#condition-filter"),
  locationFilter: document.querySelector("#location-filter"),
  sortFilter: document.querySelector("#sort-filter"),
  clearFilters: document.querySelector("#clear-filters"),
  totalCount: document.querySelector("#total-count"),
  availableCount: document.querySelector("#available-count"),
  assignedCount: document.querySelector("#assigned-count"),
  attentionCount: document.querySelector("#attention-count"),
  addButton: document.querySelector("#add-button"),
  importButton: document.querySelector("#import-button"),
  importInput: document.querySelector("#import-input"),
  exportButton: document.querySelector("#export-button"),
  dialog: document.querySelector("#asset-dialog"),
  form: document.querySelector("#asset-form"),
  dialogTitle: document.querySelector("#dialog-title"),
  closeDialog: document.querySelector("#close-dialog"),
  cancelDialog: document.querySelector("#cancel-dialog"),
  formError: document.querySelector("#form-error"),
  confirmDialog: document.querySelector("#confirm-dialog"),
  confirmDelete: document.querySelector("#confirm-delete"),
  toast: document.querySelector("#toast"),
};

let assets = loadAssets();
let deleteAssetId = null;
let toastTimer = null;

function loadAssets() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) {
      const savedVersion = localStorage.getItem(STORAGE_VERSION_KEY);
      if (savedVersion !== STORAGE_VERSION) {
        const existingIds = new Set(saved.map((asset) => asset.id));
        const merged = [
          ...saved,
          ...seedAssets.filter((asset) => !existingIds.has(asset.id)),
        ];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
        return merged;
      }
      return saved;
    }
  } catch {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // The app can continue in memory when browser storage is unavailable.
    }
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedAssets));
    localStorage.setItem(STORAGE_VERSION_KEY, STORAGE_VERSION);
  } catch {
    // The app can continue in memory when browser storage is unavailable.
  }
  return seedAssets;
}

function saveAssets() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(assets));
  } catch {
    showToast("Could not save changes. Check browser storage settings.");
    return false;
  }
  return true;
}

function createId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `asset-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function escapeCsv(value) {
  const text = value == null ? "" : String(value);
  return `"${text.replaceAll('"', '""')}"`;
}

function statusClass(status) {
  return {
    Available: "badge-available",
    Assigned: "badge-assigned",
    "In Repair": "badge-repair",
    Retired: "badge-retired",
  }[status] || "";
}

function conditionClass(condition) {
  return `condition-${condition.toLowerCase().replaceAll(" ", "-")}`;
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    const next = text[index + 1];

    if (quoted) {
      if (character === '"' && next === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (character !== "\r") {
      field += character;
    }
  }

  if (quoted) {
    throw new Error("The CSV contains an unfinished quoted field.");
  }

  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }

  return rows;
}

function showToast(message) {
  clearTimeout(toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 2600);
}

function updateStats() {
  elements.totalCount.textContent = assets.length;
  elements.availableCount.textContent = assets.filter(
    (asset) => asset.status === "Available"
  ).length;
  elements.assignedCount.textContent = assets.filter(
    (asset) => asset.status === "Assigned"
  ).length;
  elements.attentionCount.textContent = assets.filter(
    (asset) =>
      asset.status === "In Repair" ||
      asset.status === "Retired" ||
      asset.condition === "Poor"
  ).length;
}

function filteredAssets() {
  const query = elements.search.value.trim().toLowerCase();
  const status = elements.statusFilter.value;
  const category = elements.categoryFilter.value;
  const condition = elements.conditionFilter.value;
  const location = elements.locationFilter.value;

  const matches = assets.filter((asset) => {
    const searchable = [
      asset.assetTag,
      asset.name,
      asset.manufacturer,
      asset.model,
      asset.serial,
      asset.assignedTo,
      asset.location,
    ]
      .join(" ")
      .toLowerCase();

    return (
      (!query || searchable.includes(query)) &&
      (!status || asset.status === status) &&
      (!category || asset.category === category) &&
      (!condition || asset.condition === condition) &&
      (!location || asset.location === location)
    );
  });

  const sort = elements.sortFilter.value;
  return matches.sort((first, second) => {
    if (sort === "name-desc") {
      return second.name.localeCompare(first.name);
    }
    if (sort === "tag-asc") {
      return first.assetTag.localeCompare(second.assetTag);
    }
    if (sort === "purchase-desc") {
      return (second.purchaseDate || "").localeCompare(first.purchaseDate || "");
    }
    if (sort === "purchase-asc") {
      return (first.purchaseDate || "").localeCompare(second.purchaseDate || "");
    }
    return first.name.localeCompare(second.name);
  });
}

function createCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text;
  return cell;
}

function createAssetRow(asset) {
  const row = document.createElement("tr");

  const assetCell = document.createElement("td");
  const assetName = document.createElement("div");
  assetName.className = "asset-name";
  const name = document.createElement("strong");
  name.textContent = asset.name;
  const tag = document.createElement("span");
  tag.textContent = asset.assetTag;
  assetName.append(name, tag);
  assetCell.append(assetName);

  const statusCell = document.createElement("td");
  const statusBadge = document.createElement("span");
  statusBadge.className = `badge ${statusClass(asset.status)}`;
  statusBadge.textContent = asset.status;
  statusCell.append(statusBadge);

  const conditionCell = document.createElement("td");
  const condition = document.createElement("span");
  condition.className = `condition ${conditionClass(asset.condition)}`;
  condition.textContent = asset.condition;
  conditionCell.append(condition);

  const actionsCell = document.createElement("td");
  const actions = document.createElement("div");
  actions.className = "actions";
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "icon-button";
  edit.setAttribute("aria-label", `Edit ${asset.name}`);
  edit.textContent = "✎";
  edit.addEventListener("click", () => openEditDialog(asset.id));

  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "icon-button icon-button-danger";
  remove.setAttribute("aria-label", `Delete ${asset.name}`);
  remove.textContent = "×";
  remove.addEventListener("click", () => openDeleteDialog(asset.id));

  actions.append(edit, remove);
  actionsCell.append(actions);

  row.append(
    assetCell,
    createCell(asset.category),
    statusCell,
    createCell(asset.assignedTo || "—"),
    createCell(asset.location || "—"),
    conditionCell,
    actionsCell
  );

  return row;
}

function render() {
  const visibleAssets = filteredAssets();
  populateLocationFilter();
  elements.body.replaceChildren();
  visibleAssets.forEach((asset) => elements.body.append(createAssetRow(asset)));

  elements.empty.hidden = visibleAssets.length > 0;
  elements.body.parentElement.hidden = visibleAssets.length === 0;
  elements.summary.textContent =
    visibleAssets.length === assets.length
      ? `Showing ${assets.length} ${assets.length === 1 ? "asset" : "assets"}`
      : `Showing ${visibleAssets.length} of ${assets.length} assets`;
  updateStats();
}

function populateLocationFilter() {
  const currentLocation = elements.locationFilter.value;
  const locations = [
    ...new Set(
      assets
        .map((asset) => asset.location)
        .filter(Boolean)
        .sort((first, second) => first.localeCompare(second))
    ),
  ];

  elements.locationFilter.replaceChildren(
    new Option("All locations", ""),
    ...locations.map((location) => new Option(location, location))
  );

  if (locations.includes(currentLocation)) {
    elements.locationFilter.value = currentLocation;
  }
}

function resetForm() {
  elements.form.reset();
  elements.form.elements.id.value = "";
  elements.form.elements.status.value = "Available";
  elements.form.elements.condition.value = "Excellent";
  elements.formError.textContent = "";
}

function openAddDialog() {
  resetForm();
  elements.dialogTitle.textContent = "Add hardware";
  elements.dialog.showModal();
  elements.form.elements.assetTag.focus();
}

function openEditDialog(id) {
  const asset = assets.find((item) => item.id === id);
  if (!asset) {
    return;
  }

  resetForm();
  elements.dialogTitle.textContent = "Edit hardware";
  Object.entries(asset).forEach(([key, value]) => {
    if (elements.form.elements[key]) {
      elements.form.elements[key].value = value;
    }
  });
  elements.dialog.showModal();
  elements.form.elements.assetTag.focus();
}

function openDeleteDialog(id) {
  deleteAssetId = id;
  elements.confirmDialog.returnValue = "";
  elements.confirmDialog.showModal();
}

function closeDialog() {
  elements.dialog.close();
  resetForm();
}

function saveAsset(event) {
  event.preventDefault();
  const formData = new FormData(elements.form);
  const asset = Object.fromEntries(formData.entries());
  const isEdit = Boolean(asset.id);

  asset.assetTag = asset.assetTag.trim();
  asset.name = asset.name.trim();
  asset.manufacturer = asset.manufacturer.trim();
  asset.model = asset.model.trim();
  asset.serial = asset.serial.trim();
  asset.assignedTo = asset.assignedTo.trim();
  asset.location = asset.location.trim();
  asset.notes = asset.notes.trim();

  if (!asset.assetTag || !asset.name || !asset.category || !asset.status) {
    elements.formError.textContent = "Please complete all required fields.";
    return;
  }

  const duplicate = assets.find(
    (item) =>
      item.id !== asset.id &&
      item.assetTag.toLowerCase() === asset.assetTag.toLowerCase()
  );

  if (duplicate) {
    elements.formError.textContent =
      "That asset tag is already in use. Enter a unique tag.";
    return;
  }

  if (isEdit) {
    const index = assets.findIndex((item) => item.id === asset.id);
    if (index !== -1) {
      assets[index] = asset;
    }
  } else {
    asset.id = createId();
    assets.unshift(asset);
  }

  if (saveAssets()) {
    closeDialog();
    render();
    showToast(isEdit ? "Hardware updated." : "Hardware added.");
  }
}

function deleteAsset() {
  if (!deleteAssetId) {
    return;
  }

  assets = assets.filter((asset) => asset.id !== deleteAssetId);
  deleteAssetId = null;
  if (saveAssets()) {
    render();
    showToast("Hardware deleted.");
  }
}

function exportCsv() {
  const headers = [
    "Asset Tag",
    "Name",
    "Category",
    "Status",
    "Manufacturer",
    "Model",
    "Serial",
    "Assigned To",
    "Location",
    "Condition",
    "Purchase Date",
    "Purchase Cost",
    "Notes",
  ];
  const rows = filteredAssets().map((asset) => [
    asset.assetTag,
    asset.name,
    asset.category,
    asset.status,
    asset.manufacturer,
    asset.model,
    asset.serial,
    asset.assignedTo,
    asset.location,
    asset.condition,
    asset.purchaseDate,
    asset.purchaseCost,
    asset.notes,
  ]);

  const csv = [headers, ...rows].map((row) => row.map(escapeCsv).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "hardware-inventory.csv";
  link.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${rows.length} ${rows.length === 1 ? "asset" : "assets"}.`);
}

function importCsv(event) {
  const file = event.target.files[0];
  if (!file) {
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const rows = parseCsv(String(reader.result).replace(/^\uFEFF/, ""));
      if (rows.length < 2) {
        throw new Error("The CSV needs a header row and at least one asset.");
      }

      const fieldMap = {
        "asset tag": "assetTag",
        name: "name",
        category: "category",
        status: "status",
        manufacturer: "manufacturer",
        model: "model",
        serial: "serial",
        "assigned to": "assignedTo",
        location: "location",
        condition: "condition",
        "purchase date": "purchaseDate",
        "purchase cost": "purchaseCost",
        notes: "notes",
      };
      const headers = rows[0].map((header) =>
        header.trim().toLowerCase()
      );
      const imported = [];
      const tags = new Set(assets.map((asset) => asset.assetTag.toLowerCase()));

      rows.slice(1).forEach((row, rowIndex) => {
        if (!row.some((value) => value.trim())) {
          return;
        }

        const asset = {};
        headers.forEach((header, index) => {
          const field = fieldMap[header];
          if (field) {
            asset[field] = (row[index] || "").trim();
          }
        });

        if (!asset.assetTag || !asset.name) {
          throw new Error(`CSV row ${rowIndex + 2} needs an asset tag and name.`);
        }

        const normalizedTag = asset.assetTag.toLowerCase();
        if (tags.has(normalizedTag)) {
          throw new Error(
            `CSV row ${rowIndex + 2} has a duplicate asset tag: ${asset.assetTag}.`
          );
        }

        asset.id = createId();
        asset.category = asset.category || "Other";
        asset.status = asset.status || "Available";
        asset.condition = asset.condition || "Good";
        tags.add(normalizedTag);
        imported.push(asset);
      });

      if (!imported.length) {
        throw new Error("No hardware rows were found in the CSV.");
      }

      assets = [...imported, ...assets];
      if (saveAssets()) {
        render();
        showToast(
          `Imported ${imported.length} ${
            imported.length === 1 ? "asset" : "assets"
          }.`
        );
      }
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Could not import the CSV.");
    } finally {
      event.target.value = "";
    }
  };

  reader.onerror = () => {
    showToast("Could not read the selected CSV file.");
    event.target.value = "";
  };
  reader.readAsText(file);
}

function clearFilters() {
  elements.search.value = "";
  elements.statusFilter.value = "";
  elements.categoryFilter.value = "";
  elements.conditionFilter.value = "";
  elements.locationFilter.value = "";
  elements.sortFilter.value = "name-asc";
  render();
}

elements.addButton.addEventListener("click", openAddDialog);
elements.importButton.addEventListener("click", () => elements.importInput.click());
elements.importInput.addEventListener("change", importCsv);
elements.closeDialog.addEventListener("click", closeDialog);
elements.cancelDialog.addEventListener("click", closeDialog);
elements.form.addEventListener("submit", saveAsset);
elements.exportButton.addEventListener("click", exportCsv);
elements.search.addEventListener("input", render);
elements.statusFilter.addEventListener("change", render);
elements.categoryFilter.addEventListener("change", render);
elements.conditionFilter.addEventListener("change", render);
elements.locationFilter.addEventListener("change", render);
elements.sortFilter.addEventListener("change", render);
elements.clearFilters.addEventListener("click", clearFilters);
elements.confirmDelete.addEventListener("click", deleteAsset);

elements.dialog.addEventListener("click", (event) => {
  if (event.target === elements.dialog) {
    closeDialog();
  }
});

elements.confirmDialog.addEventListener("close", () => {
  if (elements.confirmDialog.returnValue !== "delete") {
    deleteAssetId = null;
  }
});

render();
