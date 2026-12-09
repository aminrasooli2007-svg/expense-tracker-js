
import {
  HandCoins,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Plus,
  Search,
  ArrowUpRight,
  ArrowDownLeft,
  CalendarDays,
  MoreHorizontal,
  Pencil,
  Trash2,
  Wallet,
  History,
  X,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { api } from "../lib/api";
import "./Debts.css";

const emptyDebtForm = {
  person: "",
  description: "",
  type: "owed",
  amount: "",
  dueDate: "",
};

const emptyPaymentForm = {
  amount: "",
  date: new Date().toISOString().split("T")[0],
  note: "",
};

const formatDateInput = (value) => {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value).slice(0, 10);
  }

  return date.toISOString().split("T")[0];
};

const normalizeDebt = (debt) => ({
  ...debt,
  amount: Number(debt.amount),
  paid: Number(debt.paid),
  dueDate: formatDateInput(debt.dueDate),
  payments: (debt.payments || []).map((payment) => ({
    ...payment,
    amount: Number(payment.amount),
    date: formatDateInput(payment.date),
  })),
});

const getDebtList = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.debts)) return response.debts;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.data?.debts)) return response.data.debts;
  return [];
};

function Debts({ currency = "AFN" }) {
  const [debts, setDebts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageError, setPageError] = useState("");

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const [activeModal, setActiveModal] = useState(null);
  const [selectedDebt, setSelectedDebt] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const [formData, setFormData] = useState(emptyDebtForm);
  const [paymentForm, setPaymentForm] = useState(emptyPaymentForm);
  const [paymentError, setPaymentError] = useState("");

  useEffect(() => {
    loadDebts();
  }, []);

  const loadDebts = async () => {
    try {
      setPageError("");
      const response = await api.debts.getAll();
      const debtList = getDebtList(response).map(normalizeDebt);
      setDebts(debtList);
      return debtList;
    } catch (error) {
      setPageError(error.message || "Failed to load debts.");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0) + ` ${currency}`;

  const getRemaining = (debt) =>
    Math.max(0, Number(debt.amount) - Number(debt.paid));

  const isOverdue = (debt) => {
    if (!debt.dueDate || getRemaining(debt) <= 0) {
      return false;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(`${debt.dueDate}T00:00:00`);

    return dueDate < today;
  };

  const getStatus = (debt) => {
    if (getRemaining(debt) === 0) return "Paid";
    if (isOverdue(debt)) return "Overdue";
    return "Pending";
  };

  const totalOwed = debts
    .filter((debt) => debt.type === "owed")
    .reduce((sum, debt) => sum + getRemaining(debt), 0);

  const totalOwe = debts
    .filter((debt) => debt.type === "owe")
    .reduce((sum, debt) => sum + getRemaining(debt), 0);

  const overdueDebts = debts.filter(isOverdue).length;

  const filteredDebts = debts.filter((debt) => {
    const matchesTab =
      activeTab === "all" || debt.type === activeTab;

    const matchesSearch =
      debt.person.toLowerCase().includes(search.toLowerCase()) ||
      (debt.description || "").toLowerCase().includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const openAddModal = () => {
    setSelectedDebt(null);
    setFormData(emptyDebtForm);
    setActiveModal("add");
    setActiveMenu(null);
    setPageError("");
  };

  const openEditModal = (debt) => {
    setSelectedDebt(debt);
    setFormData({
      person: debt.person,
      description: debt.description || "",
      type: debt.type,
      amount: String(debt.amount),
      dueDate: debt.dueDate || "",
    });
    setActiveModal("edit");
    setActiveMenu(null);
    setPageError("");
  };

  const openPaymentModal = (debt) => {
    setSelectedDebt(debt);
    setPaymentForm(emptyPaymentForm);
    setPaymentError("");
    setActiveModal("payment");
    setActiveMenu(null);
  };

  const openHistoryModal = (debt) => {
    setSelectedDebt(debt);
    setActiveModal("history");
    setActiveMenu(null);
  };

  const openDeleteModal = (debt) => {
    setSelectedDebt(debt);
    setActiveModal("delete");
    setActiveMenu(null);
  };

  const closeModal = () => {
    if (saving) return;

    setActiveModal(null);
    setSelectedDebt(null);
    setPaymentError("");
  };

  const handleDebtSubmit = async (event) => {
    event.preventDefault();

    const amount = Number(formData.amount);

    if (
      !formData.person.trim() ||
      !Number.isFinite(amount) ||
      amount <= 0
    ) {
      return;
    }

    if (activeModal === "edit" && selectedDebt && amount < selectedDebt.paid) {
      setPageError("Debt amount cannot be less than the amount already paid.");
      return;
    }

    const debtData = {
      person: formData.person.trim(),
      description: formData.description.trim(),
      type: formData.type,
      amount: String(amount),
      dueDate: formData.dueDate || null,
    };

    try {
      setSaving(true);
      setPageError("");

      if (activeModal === "edit" && selectedDebt) {
        await api.debts.update(selectedDebt.id, debtData);
      } else {
        await api.debts.create(debtData);
      }

      await loadDebts();
      setActiveModal(null);
      setSelectedDebt(null);
    } catch (error) {
      setPageError(error.message || "Failed to save debt.");
    } finally {
      setSaving(false);
    }
  };

  const handlePaymentSubmit = async (event) => {
    event.preventDefault();

    if (!selectedDebt) return;

    const amount = Number(paymentForm.amount);
    const remaining = getRemaining(selectedDebt);

    if (!Number.isFinite(amount) || amount <= 0) {
      setPaymentError("Enter a valid payment amount.");
      return;
    }

    if (amount > remaining) {
      setPaymentError(
        `Payment cannot exceed ${formatMoney(remaining)}.`
      );
      return;
    }

    try {
      setSaving(true);
      setPaymentError("");

      await api.debts.addPayment(selectedDebt.id, {
        amount: String(amount),
        date: paymentForm.date,
        note: paymentForm.note.trim(),
      });

      await loadDebts();
      setActiveModal(null);
      setSelectedDebt(null);
    } catch (error) {
      setPaymentError(error.message || "Failed to record payment.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!selectedDebt) return;

    try {
      setSaving(true);
      setPageError("");

      await api.debts.delete(selectedDebt.id);
      await loadDebts();

      setActiveModal(null);
      setSelectedDebt(null);
    } catch (error) {
      setPageError(error.message || "Failed to delete debt.");
    } finally {
      setSaving(false);
    }
  };

  const updateForm = (field, value) => {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const updatePaymentForm = (field, value) => {
    setPaymentForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  return (
    <div className="debts-page">
      <div className="debts-heading">
        <div>
          <div className="debts-eyebrow">
            <HandCoins size={15} />
            FINANCIAL MANAGEMENT
          </div>
          <h2>Debts Management</h2>
          <p>Track money you owe and money owed to you.</p>
        </div>

        <button className="add-button" onClick={openAddModal}>
          <Plus size={17} />
          <span>Add New Debt</span>
        </button>
      </div>

      {pageError && (
        <div className="debt-form-error">{pageError}</div>
      )}

      <div className="debts-overview">
        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>Owed to Me</span>
            <div className="debt-stat-icon owed">
              <TrendingUp size={19} />
            </div>
          </div>
          <h3>{formatMoney(totalOwed)}</h3>
          <p>Money people need to pay you</p>
        </div>

        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>I Owe</span>
            <div className="debt-stat-icon owe">
              <TrendingDown size={19} />
            </div>
          </div>
          <h3>{formatMoney(totalOwe)}</h3>
          <p>Money you need to pay others</p>
        </div>

        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>Net Debt</span>
            <div className="debt-stat-icon net">
              <HandCoins size={19} />
            </div>
          </div>
          <h3>{formatMoney(totalOwed - totalOwe)}</h3>
          <p>Your remaining net position</p>
        </div>

        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>Overdue Debts</span>
            <div className="debt-stat-icon overdue">
              <AlertCircle size={19} />
            </div>
          </div>
          <h3>{overdueDebts}</h3>
          <p>Unpaid debts past due date</p>
        </div>
      </div>

      <div className="debts-content">
        <div className="debts-section-header">
          <div>
            <h3>All Debts</h3>
            <p>Manage and monitor your outstanding balances.</p>
          </div>
          <span className="debt-count">
            {filteredDebts.length} Records
          </span>
        </div>

        <div className="debts-toolbar">
          <div className="debts-tabs">
            {[
              { id: "all", label: "All Debts" },
              { id: "owed", label: "Owed to Me" },
              { id: "owe", label: "I Owe" },
            ].map((tab) => (
              <button
                key={tab.id}
                className={activeTab === tab.id ? "active" : ""}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="debts-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search debts..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="debts-table-wrapper">
          <table className="debts-table">
            <thead>
              <tr>
                <th>Person</th>
                <th>Type</th>
                <th>Total Amount</th>
                <th>Paid</th>
                <th>Remaining</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDebts.map((debt) => {
                const remaining = getRemaining(debt);
                const status = getStatus(debt);

                return (
                  <tr key={debt.id}>
                    <td>
                      <div className="debt-person">
                        <div className={`debt-person-avatar ${debt.type}`}>
                          {debt.person.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{debt.person}</strong>
                          <span>{debt.description || "No description"}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className={`debt-type ${debt.type}`}>
                        {debt.type === "owed" ? (
                          <ArrowDownLeft size={13} />
                        ) : (
                          <ArrowUpRight size={13} />
                        )}
                        {debt.type === "owed" ? "Owed to me" : "I owe"}
                      </span>
                    </td>

                    <td>{formatMoney(debt.amount)}</td>
                    <td className="debt-paid">
                      {formatMoney(debt.paid)}
                    </td>
                    <td className="debt-remaining">
                      {formatMoney(remaining)}
                    </td>

                    <td>
                      <span className="debt-date">
                        <CalendarDays size={14} />
                        {debt.dueDate || "No date"}
                      </span>
                    </td>

                    <td>
                      <span className={`debt-status ${status.toLowerCase()}`}>
                        {status}
                      </span>
                    </td>

                    <td>
                      <div className="debt-actions">
                        <button
                          className="debt-more-button"
                          title="More options"
                          onClick={() =>
                            setActiveMenu(
                              activeMenu === debt.id ? null : debt.id
                            )
                          }
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {activeMenu === debt.id && (
                          <div className="debt-action-menu">
                            {remaining > 0 && (
                              <button onClick={() => openPaymentModal(debt)}>
                                <Wallet size={15} />
                                Record Payment
                              </button>
                            )}

                            <button onClick={() => openHistoryModal(debt)}>
                              <History size={15} />
                              Payment History
                            </button>

                            <button onClick={() => openEditModal(debt)}>
                              <Pencil size={15} />
                              Edit Debt
                            </button>

                            <button
                              className="danger"
                              onClick={() => openDeleteModal(debt)}
                            >
                              <Trash2 size={15} />
                              Delete Debt
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {loading && (
            <div className="debts-empty">
              <span>Loading debts...</span>
            </div>
          )}

          {!loading && filteredDebts.length === 0 && (
            <div className="debts-empty">
              <HandCoins size={30} />
              <strong>No debts found</strong>
              <span>Try changing your search or add a new debt.</span>
            </div>
          )}
        </div>
      </div>

      {activeModal === "add" || activeModal === "edit" ? (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="transaction-modal debt-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>
                  {activeModal === "edit" ? "Edit Debt" : "Add New Debt"}
                </h2>
                <p>Enter the details of your debt.</p>
              </div>
              <button className="modal-close" onClick={closeModal}>
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleDebtSubmit}>
              <div className="form-group">
                <label>Person Name</label>
                <input
                  required
                  maxLength={100}
                  value={formData.person}
                  onChange={(event) =>
                    updateForm("person", event.target.value)
                  }
                  placeholder="Enter person's name"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input
                  maxLength={250}
                  value={formData.description}
                  onChange={(event) =>
                    updateForm("description", event.target.value)
                  }
                  placeholder="What is this debt for?"
                />
              </div>

              <div className="form-group">
                <label>Debt Type</label>
                <select
                  value={formData.type}
                  onChange={(event) =>
                    updateForm("type", event.target.value)
                  }
                >
                  <option value="owed">Money owed to me</option>
                  <option value="owe">Money I owe</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Amount ({currency})</label>
                  <input
                    required
                    type="number"
                    min={selectedDebt ? selectedDebt.paid : 0.01}
                    step="0.01"
                    value={formData.amount}
                    onChange={(event) =>
                      updateForm("amount", event.target.value)
                    }
                    placeholder="0.00"
                  />
                  {activeModal === "edit" && (
                    <small>
                      Amount cannot be less than {formatMoney(selectedDebt.paid)} already paid.
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(event) =>
                      updateForm("dueDate", event.target.value)
                    }
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button type="submit" className="save-button" disabled={saving}>
                  {saving
                    ? "Saving..."
                    : activeModal === "edit"
                      ? "Save Changes"
                      : "Save Debt"}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      {activeModal === "payment" && selectedDebt && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="transaction-modal debt-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>Record Payment</h2>
                <p>
                  {selectedDebt.type === "owed"
                    ? `Record money received from ${selectedDebt.person}.`
                    : `Record money paid to ${selectedDebt.person}.`}
                </p>
              </div>
              <button className="modal-close" onClick={closeModal}>
                <X size={19} />
              </button>
            </div>

            <div className="debt-payment-balance">
              <span>Remaining Balance</span>
              <strong>{formatMoney(getRemaining(selectedDebt))}</strong>
            </div>

            <form onSubmit={handlePaymentSubmit}>
              <div className="form-group">
                <label>Payment Amount ({currency})</label>
                <input
                  required
                  autoFocus
                  type="number"
                  min="0.01"
                  max={getRemaining(selectedDebt)}
                  step="0.01"
                  value={paymentForm.amount}
                  onChange={(event) => {
                    updatePaymentForm("amount", event.target.value);
                    setPaymentError("");
                  }}
                  placeholder="Enter payment amount"
                />
              </div>

              <div className="form-group">
                <label>Payment Date</label>
                <input
                  required
                  type="date"
                  value={paymentForm.date}
                  onChange={(event) =>
                    updatePaymentForm("date", event.target.value)
                  }
                />
              </div>

              <div className="form-group">
                <label>Note (Optional)</label>
                <input
                  maxLength={250}
                  value={paymentForm.note}
                  onChange={(event) =>
                    updatePaymentForm("note", event.target.value)
                  }
                  placeholder="Payment details"
                />
              </div>

              {paymentError && (
                <p className="debt-form-error">{paymentError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button type="submit" className="save-button" disabled={saving}>
                  {saving ? "Saving..." : "Confirm Payment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeModal === "history" && selectedDebt && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="transaction-modal debt-modal debt-history-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>Payment History</h2>
                <p>
                  {selectedDebt.person} · {selectedDebt.description || "Debt"}
                </p>
              </div>
              <button className="modal-close" onClick={closeModal}>
                <X size={19} />
              </button>
            </div>

            <div className="debt-history-summary">
              <div>
                <span>Total Amount</span>
                <strong>{formatMoney(selectedDebt.amount)}</strong>
              </div>
              <div>
                <span>Total Paid</span>
                <strong>{formatMoney(selectedDebt.paid)}</strong>
              </div>
              <div>
                <span>Remaining</span>
                <strong>{formatMoney(getRemaining(selectedDebt))}</strong>
              </div>
            </div>

            <div className="debt-history-list">
              {(selectedDebt.payments || []).length > 0 ? (
                selectedDebt.payments.map((payment) => (
                  <div className="debt-history-item" key={payment.id}>
                    <div className="debt-history-icon">
                      <CheckCircle2 size={17} />
                    </div>
                    <div className="debt-history-info">
                      <strong>{formatMoney(payment.amount)}</strong>
                      <span>{payment.note || "Payment recorded"}</span>
                    </div>
                    <time>{payment.date}</time>
                  </div>
                ))
              ) : (
                <div className="debt-history-empty">
                  <History size={28} />
                  <strong>No payments yet</strong>
                  <span>Payment records will appear here.</span>
                </div>
              )}
            </div>

            <div className="modal-actions">
              <button className="save-button" onClick={closeModal}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {activeModal === "delete" && selectedDebt && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="transaction-modal debt-delete-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="debt-delete-icon">
              <Trash2 size={23} />
            </div>
            <h2>Delete Debt?</h2>
            <p>
              Are you sure you want to delete the debt record for{" "}
              <strong>{selectedDebt.person}</strong>? Its payment history will
              also be deleted.
            </p>

            <div className="modal-actions">
              <button
                className="cancel-button"
                onClick={closeModal}
                disabled={saving}
              >
                Cancel
              </button>
              <button
                className="debt-confirm-delete"
                onClick={handleDelete}
                disabled={saving}
              >
                {saving ? "Deleting..." : "Delete Debt"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Debts;
