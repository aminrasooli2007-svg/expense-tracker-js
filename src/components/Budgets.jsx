
import { useEffect, useMemo, useState } from "react";
import {
  Target,
  Plus,
  CalendarDays,
  Wallet,
  TrendingUp,
  AlertTriangle,
  Pencil,
  Trash2,
  X,
  Check,
} from "lucide-react";
import { api } from "../lib/api";

const currentMonth = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
};

const formatMoney = (amount, currency) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount) || 0);

function Budgets({ currency = "AFN", onNotify }) {
  const [month, setMonth] = useState(currentMonth());
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editingBudget, setEditingBudget] = useState(null);
  const [deletingBudget, setDeletingBudget] = useState(null);
  const [formData, setFormData] = useState({
    category: "",
    amount: "",
  });

  const notify = (message, type = "success") => {
    if (onNotify) onNotify(message, type);
  };

  const loadBudgets = async () => {
    try {
      setLoading(true);
      const response = await api.budgets.getAll(month);
      setBudgets(response.data.budgets || []);
    } catch (error) {
      notify(error.message, "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBudgets();
  }, [month]);

  const totals = useMemo(
    () =>
      budgets.reduce(
        (result, budget) => ({
          planned: result.planned + Number(budget.amount || 0),
          spent: result.spent + Number(budget.spent || 0),
          remaining: result.remaining + Number(budget.remaining || 0),
        }),
        { planned: 0, spent: 0, remaining: 0 }
      ),
    [budgets]
  );

  const overallPercentage =
    totals.planned > 0
      ? Math.round((totals.spent / totals.planned) * 100)
      : 0;

  const openCreateModal = () => {
    setEditingBudget(null);
    setFormData({ category: "", amount: "" });
    setModalOpen(true);
  };

  const openEditModal = (budget) => {
    setEditingBudget(budget);
    setFormData({
      category: budget.category,
      amount: String(budget.amount),
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setModalOpen(false);
    setEditingBudget(null);
    setFormData({ category: "", amount: "" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const category = formData.category.trim();
    const amount = Number(formData.amount);

    if (!category || !Number.isFinite(amount) || amount <= 0) {
      notify("Enter a valid category and budget amount.", "error");
      return;
    }

    try {
      setSaving(true);

      if (editingBudget) {
        const response = await api.budgets.update(editingBudget.id, {
          category,
          amount,
        });

        const updatedBudget = response?.data?.budget;

        setBudgets((current) =>
          current.map((budget) =>
            String(budget.id) === String(editingBudget.id)
              ? {
                  ...budget,
                  ...(updatedBudget || {}),
                  category,
                  amount,
                }
              : budget
          )
        );

        setModalOpen(false);
        setEditingBudget(null);
        setFormData({ category: "", amount: "" });

        notify("Budget updated successfully.");
        await loadBudgets();
      } else {
        await api.budgets.create({
          category,
          amount,
          month,
        });

        setModalOpen(false);
        setFormData({ category: "", amount: "" });

        notify("Budget created successfully.");
        await loadBudgets();
      }
    } catch (error) {
      notify(error.message || "Unable to save budget.", "error");
    } finally {
      setSaving(false);
    }
  };

  const openDeleteModal = (budget) => {
    setDeletingBudget(budget);
    setDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    if (deleting) return;
    setDeleteModalOpen(false);
    setDeletingBudget(null);
  };

  const confirmDelete = async () => {
    if (!deletingBudget || deleting) return;

    try {
      setDeleting(true);

      await api.budgets.delete(deletingBudget.id);

      setBudgets((current) =>
        current.filter(
          (budget) =>
            String(budget.id) !== String(deletingBudget.id)
        )
      );

      setDeleteModalOpen(false);
      setDeletingBudget(null);

      notify("Budget deleted successfully.");
      await loadBudgets();
    } catch (error) {
      notify(error.message || "Unable to delete budget.", "error");
    } finally {
      setDeleting(false);
    }
  };

  const getProgressColor = (percentage) => {
    if (percentage >= 100) return "danger";
    if (percentage >= 80) return "warning";
    return "normal";
  };

  return (
    <section className="budgets-page">
      <div className="budgets-heading">
        <div>
          <div className="budgets-eyebrow">
            <Target size={15} />
            FINANCIAL PLANNING
          </div>
          <h2>Monthly Budgets</h2>
          <p>Set spending limits and stay in control of your money.</p>
        </div>

        <div className="budgets-heading-actions">
          <label className="budget-month-picker">
            <CalendarDays size={17} />
            <input
              type="month"
              value={month}
              onChange={(event) => setMonth(event.target.value)}
            />
          </label>

          <button className="add-button" onClick={openCreateModal}>
            <Plus size={17} />
            <span>New Budget</span>
          </button>
        </div>
      </div>

      <div className="budget-overview">
        <div className="budget-overview-card budget-overview-primary">
          <div className="budget-overview-top">
            <span>Total Budget</span>
            <div className="budget-overview-icon">
              <Wallet size={19} />
            </div>
          </div>
          <h3>{formatMoney(totals.planned, currency)}</h3>
          <p>Planned spending for this month</p>
        </div>

        <div className="budget-overview-card">
          <div className="budget-overview-top">
            <span>Total Spent</span>
            <div className="budget-overview-icon spent">
              <TrendingUp size={19} />
            </div>
          </div>
          <h3>{formatMoney(totals.spent, currency)}</h3>
          <p>{overallPercentage}% of your total budget used</p>
        </div>

        <div className="budget-overview-card">
          <div className="budget-overview-top">
            <span>Remaining</span>
            <div className="budget-overview-icon remaining">
              <Target size={19} />
            </div>
          </div>
          <h3>{formatMoney(totals.remaining, currency)}</h3>
          <p>Available across your budgets</p>
        </div>
      </div>

      <div className="budgets-section-header">
        <div>
          <h3>Category Budgets</h3>
          <p>Track how much you spend in each category.</p>
        </div>
        <span className="budget-count">
          {budgets.length} {budgets.length === 1 ? "budget" : "budgets"}
        </span>
      </div>

      {loading ? (
        <div className="budgets-empty">
          <div className="budget-loading-spinner" />
          <p>Loading your budgets...</p>
        </div>
      ) : budgets.length === 0 ? (
        <div className="budgets-empty">
          <div className="budgets-empty-icon">
            <Target size={28} />
          </div>
          <h3>No budgets yet</h3>
          <p>Create your first category budget to start tracking spending.</p>
          <button className="add-button" onClick={openCreateModal}>
            <Plus size={17} />
            <span>Create your first budget</span>
          </button>
        </div>
      ) : (
        <div className="budget-cards-grid">
          {budgets.map((budget) => {
            const percentage = Number(budget.percentage) || 0;
            const progressColor = getProgressColor(percentage);

            return (
              <article className="budget-card" key={budget.id}>
                <div className="budget-card-top">
                  <div className="budget-category-icon">
                    <Wallet size={19} />
                  </div>

                  <div className="budget-card-actions">
                    <button
                      className="edit-button"
                      title="Edit budget"
                      onClick={() => openEditModal(budget)}
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="delete-button"
                      title="Delete budget"
                      onClick={() => openDeleteModal(budget)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h4>{budget.category}</h4>

                <div className="budget-amount-row">
                  <strong>
                    {formatMoney(budget.spent, currency)}
                  </strong>
                  <span>
                    of {formatMoney(budget.amount, currency)}
                  </span>
                </div>

                <div className="budget-progress-track">
                  <div
                    className={`budget-progress-fill ${progressColor}`}
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                    }}
                  />
                </div>

                <div className="budget-card-bottom">
                  <span className={`budget-percentage ${progressColor}`}>
                    {percentage}% used
                  </span>
                  <span>
                    {budget.isExceeded
                      ? `${formatMoney(
                          Number(budget.spent) - Number(budget.amount),
                          currency
                        )} over`
                      : `${formatMoney(budget.remaining, currency)} left`}
                  </span>
                </div>

                {budget.isExceeded && (
                  <div className="budget-warning">
                    <AlertTriangle size={14} />
                    Budget limit exceeded
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {modalOpen && (
        <div className="modal-overlay" onMouseDown={closeModal}>
          <div
            className="transaction-modal budget-modal"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>{editingBudget ? "Edit Budget" : "Create Budget"}</h2>
                <p>
                  {editingBudget
                    ? "Update your category spending limit."
                    : "Set a spending limit for a category."}
                </p>
              </div>

              <button
                className="modal-close"
                onClick={closeModal}
                type="button"
                disabled={saving}
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="budget-category">Category</label>
                <input
                  id="budget-category"
                  type="text"
                  maxLength={50}
                  placeholder="e.g. Food, Transport, Shopping"
                  value={formData.category}
                  onChange={(event) =>
                    setFormData((current) => ({
                      ...current,
                      category: event.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="budget-amount">
                  Budget Amount ({currency})
                </label>
                <input
                  id="budget-amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Enter your budget"
                  value={formData.amount}
                  onChange={(event) =>
                    setFormData((current) => ({
                      ...current,
                      amount: event.target.value,
                    }))
                  }
                  required
                />
              </div>

              <div className="budget-modal-month">
                <CalendarDays size={16} />
                Budget month: <strong>{month}</strong>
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

                <button
                  type="submit"
                  className="save-button"
                  disabled={saving}
                >
                  <Check size={16} />
                  {saving
                    ? "Saving..."
                    : editingBudget
                      ? "Save Changes"
                      : "Create Budget"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteModalOpen && deletingBudget && (
        <div
          className="modal-overlay budget-delete-overlay"
          onMouseDown={closeDeleteModal}
        >
          <div
            className="budget-delete-modal"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="budget-delete-close"
              type="button"
              onClick={closeDeleteModal}
              disabled={deleting}
            >
              <X size={19} />
            </button>

            <div className="budget-delete-icon">
              <AlertTriangle size={27} />
            </div>

            <h3>Delete this budget?</h3>

            <p>
              Are you sure you want to delete the{" "}
              <strong>{deletingBudget.category}</strong> budget? This action
              cannot be undone.
            </p>

            <div className="budget-delete-actions">
              <button
                type="button"
                className="budget-delete-cancel"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="budget-delete-confirm"
                onClick={confirmDelete}
                disabled={deleting}
              >
                <Trash2 size={16} />
                {deleting ? "Deleting..." : "Yes, delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Budgets;
