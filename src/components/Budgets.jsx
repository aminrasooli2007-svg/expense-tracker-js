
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
import { useLanguage } from "../i18n/LanguageContext";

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

const translations = {
  en: {
    eyebrow: "FINANCIAL PLANNING",
    title: "Monthly Budgets",
    description: "Set spending limits and stay in control of your money.",
    newBudget: "New Budget",
    totalBudget: "Total Budget",
    plannedSpending: "Planned spending for this month",
    totalSpent: "Total Spent",
    budgetUsed: (value) => `${value}% of your total budget used`,
    remaining: "Remaining",
    available: "Available across your budgets",
    categoryBudgets: "Category Budgets",
    trackCategories: "Track how much you spend in each category.",
    budget: "budget",
    budgets: "budgets",
    loading: "Loading your budgets...",
    noBudgets: "No budgets yet",
    noBudgetsDescription: "Create your first category budget to start tracking spending.",
    createFirst: "Create your first budget",
    editBudget: "Edit budget",
    deleteBudget: "Delete budget",
    editTitle: "Edit Budget",
    createTitle: "Create Budget",
    editDescription: "Update your category spending limit.",
    createDescription: "Set a spending limit for a category.",
    category: "Category",
    categoryPlaceholder: "e.g. Food, Transport, Shopping",
    budgetAmount: (currency) => `Budget Amount (${currency})`,
    amountPlaceholder: "Enter your budget",
    budgetMonth: "Budget month:",
    cancel: "Cancel",
    saving: "Saving...",
    saveChanges: "Save Changes",
    createBudget: "Create Budget",
    deletingTitle: "Delete this budget?",
    deleteConfirmation: "Are you sure you want to delete the",
    deleteWarning: "budget? This action cannot be undone.",
    deleting: "Deleting...",
    confirmDelete: "Yes, delete",
    used: "used",
    over: "over",
    left: "left",
    exceeded: "Budget limit exceeded",
    invalid: "Enter a valid category and budget amount.",
    created: "Budget created successfully.",
    updated: "Budget updated successfully.",
    deleted: "Budget deleted successfully.",
    saveError: "Unable to save budget.",
    deleteError: "Unable to delete budget.",
    close: "Close",
  },
  fa: {
    eyebrow: "برنامه‌ریزی مالی",
    title: "بودجه‌های ماهانه",
    description: "برای مصارف خود محدودیت تعیین کنید و مدیریت پول‌تان را در دست بگیرید.",
    newBudget: "بودجه جدید",
    totalBudget: "مجموع بودجه",
    plannedSpending: "مصارف برنامه‌ریزی‌شده این ماه",
    totalSpent: "مجموع مصرف‌شده",
    budgetUsed: (value) => `${value}٪ از کل بودجه شما مصرف شده است`,
    remaining: "باقی‌مانده",
    available: "مبلغ قابل استفاده در تمام بودجه‌ها",
    categoryBudgets: "بودجه‌بندی دسته‌ها",
    trackCategories: "میزان مصرف خود را در هر دسته دنبال کنید.",
    budget: "بودجه",
    budgets: "بودجه",
    loading: "در حال بارگذاری بودجه‌ها...",
    noBudgets: "هنوز بودجه‌ای ندارید",
    noBudgetsDescription: "برای شروع مدیریت مصارف، اولین بودجه دسته‌بندی خود را ایجاد کنید.",
    createFirst: "ایجاد اولین بودجه",
    editBudget: "ویرایش بودجه",
    deleteBudget: "حذف بودجه",
    editTitle: "ویرایش بودجه",
    createTitle: "ایجاد بودجه",
    editDescription: "محدودیت مصرف این دسته را تغییر دهید.",
    createDescription: "برای یک دسته، محدودیت مصرف تعیین کنید.",
    category: "دسته‌بندی",
    categoryPlaceholder: "مثلاً غذا، حمل‌ونقل، خرید",
    budgetAmount: (currency) => `مقدار بودجه (${currency})`,
    amountPlaceholder: "مقدار بودجه را وارد کنید",
    budgetMonth: "ماه بودجه:",
    cancel: "لغو",
    saving: "در حال ذخیره...",
    saveChanges: "ذخیره تغییرات",
    createBudget: "ایجاد بودجه",
    deletingTitle: "این بودجه حذف شود؟",
    deleteConfirmation: "آیا مطمئن هستید که می‌خواهید بودجه دسته",
    deleteWarning: "را حذف کنید؟ این عمل قابل بازگشت نیست.",
    deleting: "در حال حذف...",
    confirmDelete: "بله، حذف شود",
    used: "مصرف‌شده",
    over: "بیش از حد",
    left: "باقی‌مانده",
    exceeded: "محدودیت بودجه رد شده است",
    invalid: "یک دسته‌بندی و مقدار معتبر برای بودجه وارد کنید.",
    created: "بودجه با موفقیت ایجاد شد.",
    updated: "بودجه با موفقیت ویرایش شد.",
    deleted: "بودجه با موفقیت حذف شد.",
    saveError: "ذخیره بودجه ممکن نشد.",
    deleteError: "حذف بودجه ممکن نشد.",
    close: "بستن",
  },
  ps: {
    eyebrow: "مالي پلان جوړونه",
    title: "میاشتنۍ بودیجې",
    description: "د خپلو لګښتونو لپاره حد وټاکئ او خپلې پیسې مدیریت کړئ.",
    newBudget: "نوې بودیجه",
    totalBudget: "ټوله بودیجه",
    plannedSpending: "د دې میاشتې پلان شوي لګښتونه",
    totalSpent: "ټول مصرف شوي",
    budgetUsed: (value) => `ستاسو د ټولې بودیجې ${value}٪ مصرف شوې ده`,
    remaining: "پاتې پیسې",
    available: "په ټولو بودیجو کې موجودې پیسې",
    categoryBudgets: "د کټګوریو بودیجې",
    trackCategories: "په هره کټګورۍ کې خپل لګښتونه وڅارئ.",
    budget: "بودیجه",
    budgets: "بودیجې",
    loading: "د بودیجو د بارولو په حال کې...",
    noBudgets: "تر اوسه بودیجه نشته",
    noBudgetsDescription: "د لګښتونو د څارلو لپاره خپله لومړنۍ بودیجه جوړه کړئ.",
    createFirst: "لومړنۍ بودیجه جوړه کړئ",
    editBudget: "بودیجه سمول",
    deleteBudget: "بودیجه ړنګول",
    editTitle: "بودیجه سمول",
    createTitle: "بودیجه جوړول",
    editDescription: "د دې کټګورۍ د لګښت حد بدل کړئ.",
    createDescription: "د یوې کټګورۍ لپاره د لګښت حد وټاکئ.",
    category: "کټګوري",
    categoryPlaceholder: "لکه خواړه، ترانسپورټ، پېرودنه",
    budgetAmount: (currency) => `د بودیجې اندازه (${currency})`,
    amountPlaceholder: "د بودیجې اندازه ولیکئ",
    budgetMonth: "د بودیجې میاشت:",
    cancel: "لغوه کول",
    saving: "د خوندي کولو په حال کې...",
    saveChanges: "بدلونونه خوندي کول",
    createBudget: "بودیجه جوړول",
    deletingTitle: "دا بودیجه ړنګه شي؟",
    deleteConfirmation: "ایا ډاډه یاست چې غواړئ د",
    deleteWarning: "کټګورۍ بودیجه ړنګه کړئ؟ دا کار بېرته نه شي راګرځېدای.",
    deleting: "د ړنګولو په حال کې...",
    confirmDelete: "هو، ړنګه یې کړه",
    used: "مصرف شوې",
    over: "زیات مصرف",
    left: "پاتې",
    exceeded: "د بودیجې حد پای ته رسېدلی",
    invalid: "سمه کټګوري او د بودیجې اندازه ولیکئ.",
    created: "بودیجه په بریالیتوب جوړه شوه.",
    updated: "بودیجه په بریالیتوب بدله شوه.",
    deleted: "بودیجه په بریالیتوب ړنګه شوه.",
    saveError: "بودیجه خوندي نه شوه.",
    deleteError: "بودیجه ړنګه نه شوه.",
    close: "تړل",
  },
};

function Budgets({ currency = "AFN", onNotify }) {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;
  const isRTL = language !== "en";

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
      notify(t.invalid, "error");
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

        notify(t.updated);
        await loadBudgets();
      } else {
        await api.budgets.create({
          category,
          amount,
          month,
        });

        setModalOpen(false);
        setFormData({ category: "", amount: "" });

        notify(t.created);
        await loadBudgets();
      }
    } catch (error) {
      notify(error.message || t.saveError, "error");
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

      notify(t.deleted);
      await loadBudgets();
    } catch (error) {
      notify(error.message || t.deleteError, "error");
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
    <section className="budgets-page" dir={isRTL ? "rtl" : "ltr"}>
      <div className="budgets-heading">
        <div>
          <div className="budgets-eyebrow">
            <Target size={15} />
            {t.eyebrow}
          </div>
          <h2>{t.title}</h2>
          <p>{t.description}</p>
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
            <span>{t.newBudget}</span>
          </button>
        </div>
      </div>

      <div className="budget-overview">
        <div className="budget-overview-card budget-overview-primary">
          <div className="budget-overview-top">
            <span>{t.totalBudget}</span>
            <div className="budget-overview-icon">
              <Wallet size={19} />
            </div>
          </div>
          <h3>{formatMoney(totals.planned, currency)}</h3>
          <p>{t.plannedSpending}</p>
        </div>

        <div className="budget-overview-card">
          <div className="budget-overview-top">
            <span>{t.totalSpent}</span>
            <div className="budget-overview-icon spent">
              <TrendingUp size={19} />
            </div>
          </div>
          <h3>{formatMoney(totals.spent, currency)}</h3>
          <p>{t.budgetUsed(overallPercentage)}</p>
        </div>

        <div className="budget-overview-card">
          <div className="budget-overview-top">
            <span>{t.remaining}</span>
            <div className="budget-overview-icon remaining">
              <Target size={19} />
            </div>
          </div>
          <h3>{formatMoney(totals.remaining, currency)}</h3>
          <p>{t.available}</p>
        </div>
      </div>

      <div className="budgets-section-header">
        <div>
          <h3>{t.categoryBudgets}</h3>
          <p>{t.trackCategories}</p>
        </div>
        <span className="budget-count">
          {budgets.length}{" "}
          {language === "en"
            ? budgets.length === 1 ? t.budget : t.budgets
            : t.budgets}
        </span>
      </div>

      {loading ? (
        <div className="budgets-empty">
          <div className="budget-loading-spinner" />
          <p>{t.loading}</p>
        </div>
      ) : budgets.length === 0 ? (
        <div className="budgets-empty">
          <div className="budgets-empty-icon">
            <Target size={28} />
          </div>
          <h3>{t.noBudgets}</h3>
          <p>{t.noBudgetsDescription}</p>
          <button className="add-button" onClick={openCreateModal}>
            <Plus size={17} />
            <span>{t.createFirst}</span>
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
                      title={t.editBudget}
                      aria-label={t.editBudget}
                      onClick={() => openEditModal(budget)}
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      className="delete-button"
                      title={t.deleteBudget}
                      aria-label={t.deleteBudget}
                      onClick={() => openDeleteModal(budget)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <h4>{budget.category}</h4>

                <div className="budget-amount-row" dir="ltr">
                  <strong>
                    {formatMoney(budget.spent, currency)}
                  </strong>
                  <span>
                    {language === "en" ? "of" : "از"}{" "}
                    {formatMoney(budget.amount, currency)}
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
                    {percentage}% {t.used}
                  </span>
                  <span>
                    {budget.isExceeded
                      ? `${formatMoney(
                          Number(budget.spent) - Number(budget.amount),
                          currency
                        )} ${t.over}`
                      : `${formatMoney(budget.remaining, currency)} ${t.left}`}
                  </span>
                </div>

                {budget.isExceeded && (
                  <div className="budget-warning">
                    <AlertTriangle size={14} />
                    {t.exceeded}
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
                <h2>{editingBudget ? t.editTitle : t.createTitle}</h2>
                <p>
                  {editingBudget
                    ? t.editDescription
                    : t.createDescription}
                </p>
              </div>

              <button
                className="modal-close"
                onClick={closeModal}
                type="button"
                disabled={saving}
                aria-label={t.close}
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="budget-category">{t.category}</label>
                <input
                  id="budget-category"
                  type="text"
                  maxLength={50}
                  placeholder={t.categoryPlaceholder}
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
                  {t.budgetAmount(currency)}
                </label>
                <input
                  id="budget-amount"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder={t.amountPlaceholder}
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
                {t.budgetMonth} <strong>{month}</strong>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                  disabled={saving}
                >
                  {t.cancel}
                </button>

                <button
                  type="submit"
                  className="save-button"
                  disabled={saving}
                >
                  <Check size={16} />
                  {saving
                    ? t.saving
                    : editingBudget
                      ? t.saveChanges
                      : t.createBudget}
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
              aria-label={t.close}
            >
              <X size={19} />
            </button>

            <div className="budget-delete-icon">
              <AlertTriangle size={27} />
            </div>

            <h3>{t.deletingTitle}</h3>

            <p>
              {t.deleteConfirmation}{" "}
              <strong>{deletingBudget.category}</strong>{" "}
              {t.deleteWarning}
            </p>

            <div className="budget-delete-actions">
              <button
                type="button"
                className="budget-delete-cancel"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                {t.cancel}
              </button>

              <button
                type="button"
                className="budget-delete-confirm"
                onClick={confirmDelete}
                disabled={deleting}
              >
                <Trash2 size={16} />
                {deleting ? t.deleting : t.confirmDelete}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default Budgets;
