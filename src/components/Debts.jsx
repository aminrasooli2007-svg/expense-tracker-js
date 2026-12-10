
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
import { createPortal } from "react-dom";
import { api } from "../lib/api";
import { useLanguage } from "../i18n/LanguageContext";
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

const translations = {
  en: {
    financialManagement: "FINANCIAL MANAGEMENT",
    title: "Debts Management",
    subtitle: "Track money you owe and money owed to you.",
    addDebt: "Add New Debt",
    owedToMe: "Owed to Me",
    iOwe: "I Owe",
    netDebt: "Net Debt",
    overdueDebts: "Overdue Debts",
    moneyToReceive: "Money people need to pay you",
    moneyToPay: "Money you need to pay others",
    netPosition: "Your remaining net position",
    overdueDescription: "Unpaid debts past due date",
    allDebts: "All Debts",
    manageBalances: "Manage and monitor your outstanding balances.",
    records: "Records",
    search: "Search debts...",
    person: "Person",
    type: "Type",
    totalAmount: "Total Amount",
    paid: "Paid",
    remaining: "Remaining",
    dueDate: "Due Date",
    status: "Status",
    actions: "Actions",
    noDescription: "No description",
    noDate: "No date",
    owedToMeType: "Owed to me",
    iOweType: "I owe",
    paidStatus: "Paid",
    overdueStatus: "Overdue",
    pendingStatus: "Pending",
    moreOptions: "More options",
    recordPayment: "Record Payment",
    paymentHistory: "Payment History",
    editDebt: "Edit Debt",
    deleteDebt: "Delete Debt",
    loading: "Loading debts...",
    noDebts: "No debts found",
    noDebtsDescription: "Try changing your search or add a new debt.",
    addNewDebt: "Add New Debt",
    editDebtTitle: "Edit Debt",
    debtDetails: "Enter the details of your debt.",
    personName: "Person Name",
    personPlaceholder: "Enter person's name",
    description: "Description",
    descriptionPlaceholder: "What is this debt for?",
    debtType: "Debt Type",
    moneyOwedToMe: "Money owed to me",
    moneyIOwe: "Money I owe",
    amount: "Amount",
    amountPlaceholder: "0.00",
    amountCannotBeLess: "Amount cannot be less than",
    alreadyPaid: "already paid.",
    cancel: "Cancel",
    saving: "Saving...",
    saveChanges: "Save Changes",
    saveDebt: "Save Debt",
    recordPaymentTitle: "Record Payment",
    receivedFrom: "Record money received from",
    paidTo: "Record money paid to",
    remainingBalance: "Remaining Balance",
    paymentAmount: "Payment Amount",
    paymentAmountPlaceholder: "Enter payment amount",
    paymentDate: "Payment Date",
    noteOptional: "Note (Optional)",
    paymentDetails: "Payment details",
    validPayment: "Enter a valid payment amount.",
    cannotExceed: "Payment cannot exceed",
    confirmPayment: "Confirm Payment",
    paymentRecorded: "Payment recorded",
    noPayments: "No payments yet",
    noPaymentsDescription: "Payment records will appear here.",
    close: "Close",
    deleteQuestion: "Delete Debt?",
    deleteConfirmation: "Are you sure you want to delete the debt record for",
    historyDeleted: "Its payment history will also be deleted.",
    deleting: "Deleting...",
    failedLoad: "Failed to load debts.",
    failedSave: "Failed to save debt.",
    failedPayment: "Failed to record payment.",
    failedDelete: "Failed to delete debt.",
    amountLessThanPaid: "Debt amount cannot be less than the amount already paid.",
    debt: "Debt",
  },
  fa: {
    financialManagement: "مدیریت مالی",
    title: "مدیریت قرض‌ها",
    subtitle: "پول‌هایی را که قرض دارید یا از دیگران طلب دارید، مدیریت کنید.",
    addDebt: "افزودن قرض جدید",
    owedToMe: "طلب من",
    iOwe: "قرض من",
    netDebt: "خالص قرض",
    overdueDebts: "قرض‌های سررسیدشده",
    moneyToReceive: "پولی که دیگران باید به شما بپردازند",
    moneyToPay: "پولی که باید به دیگران بپردازید",
    netPosition: "وضعیت خالص باقی‌مانده شما",
    overdueDescription: "قرض‌های پرداخت‌نشده پس از تاریخ سررسید",
    allDebts: "تمام قرض‌ها",
    manageBalances: "قرض‌ها و مبالغ باقی‌مانده را مدیریت کنید.",
    records: "مورد",
    search: "جستجوی قرض‌ها...",
    person: "شخص",
    type: "نوع",
    totalAmount: "مبلغ کل",
    paid: "پرداخت‌شده",
    remaining: "باقی‌مانده",
    dueDate: "تاریخ سررسید",
    status: "وضعیت",
    actions: "عملیات",
    noDescription: "بدون توضیحات",
    noDate: "بدون تاریخ",
    owedToMeType: "طلب من",
    iOweType: "قرض من",
    paidStatus: "تسویه‌شده",
    overdueStatus: "سررسید گذشته",
    pendingStatus: "در انتظار",
    moreOptions: "گزینه‌های بیشتر",
    recordPayment: "ثبت پرداخت",
    paymentHistory: "تاریخچه پرداخت",
    editDebt: "ویرایش قرض",
    deleteDebt: "حذف قرض",
    loading: "در حال بارگذاری قرض‌ها...",
    noDebts: "قرضی پیدا نشد",
    noDebtsDescription: "جستجوی خود را تغییر دهید یا قرض جدیدی اضافه کنید.",
    addNewDebt: "افزودن قرض جدید",
    editDebtTitle: "ویرایش قرض",
    debtDetails: "جزئیات قرض را وارد کنید.",
    personName: "نام شخص",
    personPlaceholder: "نام شخص را وارد کنید",
    description: "توضیحات",
    descriptionPlaceholder: "این قرض بابت چیست؟",
    debtType: "نوع قرض",
    moneyOwedToMe: "پولی که از من طلب دارند",
    moneyIOwe: "پولی که من قرض دارم",
    amount: "مبلغ",
    amountPlaceholder: "۰٫۰۰",
    amountCannotBeLess: "مبلغ نمی‌تواند کمتر از",
    alreadyPaid: "مبلغ پرداخت‌شده باشد.",
    cancel: "لغو",
    saving: "در حال ذخیره...",
    saveChanges: "ذخیره تغییرات",
    saveDebt: "ذخیره قرض",
    recordPaymentTitle: "ثبت پرداخت",
    receivedFrom: "ثبت پول دریافت‌شده از",
    paidTo: "ثبت پول پرداخت‌شده به",
    remainingBalance: "مبلغ باقی‌مانده",
    paymentAmount: "مبلغ پرداخت",
    paymentAmountPlaceholder: "مبلغ پرداخت را وارد کنید",
    paymentDate: "تاریخ پرداخت",
    noteOptional: "یادداشت (اختیاری)",
    paymentDetails: "جزئیات پرداخت",
    validPayment: "یک مبلغ معتبر وارد کنید.",
    cannotExceed: "مبلغ پرداخت نمی‌تواند بیشتر از",
    confirmPayment: "تأیید پرداخت",
    paymentRecorded: "پرداخت ثبت‌شده",
    noPayments: "هنوز پرداختی ثبت نشده است",
    noPaymentsDescription: "سوابق پرداخت در اینجا نمایش داده می‌شوند.",
    close: "بستن",
    deleteQuestion: "حذف قرض؟",
    deleteConfirmation: "آیا مطمئن هستید که می‌خواهید قرض مربوط به",
    historyDeleted: "را حذف کنید؟ تاریخچه پرداخت آن نیز حذف خواهد شد.",
    deleting: "در حال حذف...",
    failedLoad: "بارگذاری قرض‌ها ناموفق بود.",
    failedSave: "ذخیره قرض ناموفق بود.",
    failedPayment: "ثبت پرداخت ناموفق بود.",
    failedDelete: "حذف قرض ناموفق بود.",
    amountLessThanPaid: "مبلغ قرض نمی‌تواند کمتر از مبلغ پرداخت‌شده باشد.",
    debt: "قرض",
  },
  ps: {
    financialManagement: "مالي مدیریت",
    title: "د پورونو مدیریت",
    subtitle: "هغه پیسې تعقیب کړئ چې تاسو یې پور یا له نورو څخه طلب لرئ.",
    addDebt: "نوی پور اضافه کړئ",
    owedToMe: "زما طلب",
    iOwe: "زما پور",
    netDebt: "خالص پور",
    overdueDebts: "له نېټې تېر پورونه",
    moneyToReceive: "هغه پیسې چې نور یې باید تاسو ته درکړي",
    moneyToPay: "هغه پیسې چې تاسو یې باید نورو ته ورکړئ",
    netPosition: "ستاسو پاتې خالص وضعیت",
    overdueDescription: "ناورکړل شوي پورونه چې نېټه یې تېره شوې",
    allDebts: "ټول پورونه",
    manageBalances: "خپل پاتې پورونه او بیلانسونه مدیریت کړئ.",
    records: "ریکارډونه",
    search: "پورونه ولټوئ...",
    person: "شخص",
    type: "ډول",
    totalAmount: "ټوله اندازه",
    paid: "ورکړل شوي",
    remaining: "پاتې",
    dueDate: "د ورکړې نېټه",
    status: "حالت",
    actions: "کړنې",
    noDescription: "تشریح نشته",
    noDate: "نېټه نشته",
    owedToMeType: "زما طلب",
    iOweType: "زما پور",
    paidStatus: "تادیه شوی",
    overdueStatus: "له نېټې تېر",
    pendingStatus: "پاتې",
    moreOptions: "نور انتخابونه",
    recordPayment: "د ورکړې ثبت",
    paymentHistory: "د ورکړو تاریخچه",
    editDebt: "پور سمول",
    deleteDebt: "پور ړنګول",
    loading: "پورونه بارېږي...",
    noDebts: "پور ونه موندل شو",
    noDebtsDescription: "خپل لټون بدل کړئ یا نوی پور اضافه کړئ.",
    addNewDebt: "نوی پور اضافه کړئ",
    editDebtTitle: "پور سمول",
    debtDetails: "د خپل پور معلومات ولیکئ.",
    personName: "د شخص نوم",
    personPlaceholder: "د شخص نوم ولیکئ",
    description: "تشریح",
    descriptionPlaceholder: "دا پور د څه لپاره دی؟",
    debtType: "د پور ډول",
    moneyOwedToMe: "هغه پیسې چې له ما څخه یې پور اخیستی",
    moneyIOwe: "هغه پیسې چې زه یې پور لرم",
    amount: "اندازه",
    amountPlaceholder: "۰٫۰۰",
    amountCannotBeLess: "اندازه له دې څخه کمه کېدای نه شي:",
    alreadyPaid: "تر اوسه ورکړل شوي.",
    cancel: "لغوه",
    saving: "خوندي کېږي...",
    saveChanges: "بدلونونه خوندي کړئ",
    saveDebt: "پور خوندي کړئ",
    recordPaymentTitle: "د ورکړې ثبت",
    receivedFrom: "له دې شخص څخه ترلاسه شوې پیسې ثبت کړئ:",
    paidTo: "دې شخص ته ورکړل شوې پیسې ثبت کړئ:",
    remainingBalance: "پاتې اندازه",
    paymentAmount: "د ورکړې اندازه",
    paymentAmountPlaceholder: "د ورکړې اندازه ولیکئ",
    paymentDate: "د ورکړې نېټه",
    noteOptional: "یادښت (اختیاري)",
    paymentDetails: "د ورکړې جزئیات",
    validPayment: "د ورکړې سمه اندازه ولیکئ.",
    cannotExceed: "د ورکړې اندازه له دې څخه زیاته کېدای نه شي:",
    confirmPayment: "ورکړه تایید کړئ",
    paymentRecorded: "ثبت شوې ورکړه",
    noPayments: "تر اوسه کومه ورکړه نشته",
    noPaymentsDescription: "د ورکړو ریکارډونه به دلته ښکاره شي.",
    close: "بندول",
    deleteQuestion: "پور ړنګ کړئ؟",
    deleteConfirmation: "ایا ډاډه یاست چې د دې شخص",
    historyDeleted: "پور ړنګ کړئ؟ د ورکړو تاریخچه به یې هم ړنګه شي.",
    deleting: "ړنګېږي...",
    failedLoad: "د پورونو بارول ناکام شول.",
    failedSave: "د پور خوندي کول ناکام شول.",
    failedPayment: "د ورکړې ثبت ناکام شو.",
    failedDelete: "د پور ړنګول ناکام شول.",
    amountLessThanPaid: "د پور اندازه له ورکړل شوې اندازې څخه کمه کېدای نه شي.",
    debt: "پور",
  },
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
  const { language } = useLanguage();
  const t = (key) => translations[language]?.[key] ?? translations.en[key];
  const isRTL = language === "fa" || language === "ps";

  const [debts, setDebts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [pageError, setPageError] = useState("");

  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");

  const [activeModal, setActiveModal] = useState(null);
  const [selectedDebt, setSelectedDebt] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [menuPosition, setMenuPosition] = useState({
    top: 0,
    left: 0,
  });

  const [formData, setFormData] = useState(emptyDebtForm);
  const [paymentForm, setPaymentForm] = useState(emptyPaymentForm);
  const [paymentError, setPaymentError] = useState("");

  useEffect(() => {
    loadDebts();
  }, []);

  useEffect(() => {
    if (activeMenu === null) return;

    const handleOutsideClick = (event) => {
      if (
        !event.target.closest(".debt-action-menu") &&
        !event.target.closest(".debt-more-button")
      ) {
        setActiveMenu(null);
      }
    };

    const closeMenu = () => setActiveMenu(null);

    document.addEventListener("pointerdown", handleOutsideClick);
    window.addEventListener("resize", closeMenu);
    window.addEventListener("scroll", closeMenu, true);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      window.removeEventListener("resize", closeMenu);
      window.removeEventListener("scroll", closeMenu, true);
    };
  }, [activeMenu]);

  const loadDebts = async () => {
    try {
      setPageError("");
      const response = await api.debts.getAll();
      const debtList = getDebtList(response).map(normalizeDebt);
      setDebts(debtList);
      return debtList;
    } catch (error) {
      setPageError(error.message || t("failedLoad"));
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

  const getStatusLabel = (status) => {
    if (status === "Paid") return t("paidStatus");
    if (status === "Overdue") return t("overdueStatus");
    return t("pendingStatus");
  };

  const totalOwed = debts
    .filter((debt) => debt.type === "owed")
    .reduce((sum, debt) => sum + getRemaining(debt), 0);

  const totalOwe = debts
    .filter((debt) => debt.type === "owe")
    .reduce((sum, debt) => sum + getRemaining(debt), 0);

  const overdueDebts = debts.filter(isOverdue).length;

  const filteredDebts = debts.filter((debt) => {
    const matchesTab = activeTab === "all" || debt.type === activeTab;

    const matchesSearch =
      debt.person.toLowerCase().includes(search.toLowerCase()) ||
      (debt.description || "").toLowerCase().includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const toggleDebtMenu = (event, debtId) => {
    if (activeMenu === debtId) {
      setActiveMenu(null);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const menuWidth = 190;
    const menuHeight = 190;

    const left = Math.max(
      8,
      Math.min(
        rect.right - menuWidth,
        window.innerWidth - menuWidth - 8
      )
    );

    const spaceBelow = window.innerHeight - rect.bottom;

    const top =
      spaceBelow >= menuHeight + 8
        ? rect.bottom + 6
        : Math.max(8, rect.top - menuHeight - 6);

    setMenuPosition({ top, left });
    setActiveMenu(debtId);
  };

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

    if (!formData.person.trim() || !Number.isFinite(amount) || amount <= 0) {
      return;
    }

    if (activeModal === "edit" && selectedDebt && amount < selectedDebt.paid) {
      setPageError(t("amountLessThanPaid"));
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
      setPageError(error.message || t("failedSave"));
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
      setPaymentError(t("validPayment"));
      return;
    }

    if (amount > remaining) {
      setPaymentError(`${t("cannotExceed")} ${formatMoney(remaining)}.`);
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
      setPaymentError(error.message || t("failedPayment"));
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
      setPageError(error.message || t("failedDelete"));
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
    <div className="debts-page" dir={isRTL ? "rtl" : "ltr"}>
      <div className="debts-heading">
        <div>
          <div className="debts-eyebrow">
            <HandCoins size={15} />
            {t("financialManagement")}
          </div>
          <h2>{t("title")}</h2>
          <p>{t("subtitle")}</p>
        </div>

        <button className="add-button" onClick={openAddModal}>
          <Plus size={17} />
          <span>{t("addDebt")}</span>
        </button>
      </div>

      {pageError && <div className="debt-form-error">{pageError}</div>}

      <div className="debts-overview">
        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>{t("owedToMe")}</span>
            <div className="debt-stat-icon owed">
              <TrendingUp size={19} />
            </div>
          </div>
          <h3>{formatMoney(totalOwed)}</h3>
          <p>{t("moneyToReceive")}</p>
        </div>

        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>{t("iOwe")}</span>
            <div className="debt-stat-icon owe">
              <TrendingDown size={19} />
            </div>
          </div>
          <h3>{formatMoney(totalOwe)}</h3>
          <p>{t("moneyToPay")}</p>
        </div>

        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>{t("netDebt")}</span>
            <div className="debt-stat-icon net">
              <HandCoins size={19} />
            </div>
          </div>
          <h3>{formatMoney(totalOwed - totalOwe)}</h3>
          <p>{t("netPosition")}</p>
        </div>

        <div className="debt-stat-card">
          <div className="debt-stat-top">
            <span>{t("overdueDebts")}</span>
            <div className="debt-stat-icon overdue">
              <AlertCircle size={19} />
            </div>
          </div>
          <h3>{overdueDebts}</h3>
          <p>{t("overdueDescription")}</p>
        </div>
      </div>

      <div className="debts-content">
        <div className="debts-section-header">
          <div>
            <h3>{t("allDebts")}</h3>
            <p>{t("manageBalances")}</p>
          </div>
          <span className="debt-count">
            {filteredDebts.length} {t("records")}
          </span>
        </div>

        <div className="debts-toolbar">
          <div className="debts-tabs">
            {[
              { id: "all", label: t("allDebts") },
              { id: "owed", label: t("owedToMe") },
              { id: "owe", label: t("iOwe") },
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
              placeholder={t("search")}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>
        </div>

        <div className="debts-table-wrapper">
          <table className="debts-table">
            <thead>
              <tr>
                <th>{t("person")}</th>
                <th>{t("type")}</th>
                <th>{t("totalAmount")}</th>
                <th>{t("paid")}</th>
                <th>{t("remaining")}</th>
                <th>{t("dueDate")}</th>
                <th>{t("status")}</th>
                <th>{t("actions")}</th>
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
                          <span>{debt.description || t("noDescription")}</span>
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
                        {debt.type === "owed"
                          ? t("owedToMeType")
                          : t("iOweType")}
                      </span>
                    </td>

                    <td>{formatMoney(debt.amount)}</td>
                    <td className="debt-paid">{formatMoney(debt.paid)}</td>
                    <td className="debt-remaining">{formatMoney(remaining)}</td>

                    <td>
                      <span className="debt-date">
                        <CalendarDays size={14} />
                        {debt.dueDate || t("noDate")}
                      </span>
                    </td>

                    <td>
                      <span className={`debt-status ${status.toLowerCase()}`}>
                        {getStatusLabel(status)}
                      </span>
                    </td>

                    <td>
                      <div className="debt-actions">
                        <button
                          className="debt-more-button"
                          title={t("moreOptions")}
                          aria-label={t("moreOptions")}
                          aria-expanded={activeMenu === debt.id}
                          onClick={(event) => toggleDebtMenu(event, debt.id)}
                        >
                          <MoreHorizontal size={19} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {loading && (
            <div className="debts-empty">
              <span>{t("loading")}</span>
            </div>
          )}

          {!loading && filteredDebts.length === 0 && (
            <div className="debts-empty">
              <HandCoins size={30} />
              <strong>{t("noDebts")}</strong>
              <span>{t("noDebtsDescription")}</span>
            </div>
          )}
        </div>
      </div>

      {activeMenu !== null &&
        createPortal(
          <div
            className="debt-action-menu"
            style={{
              top: `${menuPosition.top}px`,
              left: `${menuPosition.left}px`,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            {(() => {
              const debt = debts.find((item) => item.id === activeMenu);

              if (!debt) return null;

              const remaining = getRemaining(debt);

              return (
                <>
                  {remaining > 0 && (
                    <button onClick={() => openPaymentModal(debt)}>
                      <Wallet size={15} />
                      {t("recordPayment")}
                    </button>
                  )}

                  <button onClick={() => openHistoryModal(debt)}>
                    <History size={15} />
                    {t("paymentHistory")}
                  </button>

                  <button onClick={() => openEditModal(debt)}>
                    <Pencil size={15} />
                    {t("editDebt")}
                  </button>

                  <button
                    className="danger"
                    onClick={() => openDeleteModal(debt)}
                  >
                    <Trash2 size={15} />
                    {t("deleteDebt")}
                  </button>
                </>
              );
            })()}
          </div>,
          document.body
        )}

      {(activeModal === "add" || activeModal === "edit") && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="transaction-modal debt-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>
                  {activeModal === "edit" ? t("editDebtTitle") : t("addNewDebt")}
                </h2>
                <p>{t("debtDetails")}</p>
              </div>
              <button className="modal-close" onClick={closeModal}>
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleDebtSubmit}>
              <div className="form-group">
                <label>{t("personName")}</label>
                <input
                  required
                  maxLength={100}
                  value={formData.person}
                  onChange={(event) =>
                    updateForm("person", event.target.value)
                  }
                  placeholder={t("personPlaceholder")}
                />
              </div>

              <div className="form-group">
                <label>{t("description")}</label>
                <input
                  maxLength={250}
                  value={formData.description}
                  onChange={(event) =>
                    updateForm("description", event.target.value)
                  }
                  placeholder={t("descriptionPlaceholder")}
                />
              </div>

              <div className="form-group">
                <label>{t("debtType")}</label>
                <select
                  value={formData.type}
                  onChange={(event) => updateForm("type", event.target.value)}
                >
                  <option value="owed">{t("moneyOwedToMe")}</option>
                  <option value="owe">{t("moneyIOwe")}</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>
                    {t("amount")} ({currency})
                  </label>
                  <input
                    required
                    type="number"
                    min={selectedDebt ? selectedDebt.paid : 0.01}
                    step="0.01"
                    value={formData.amount}
                    onChange={(event) =>
                      updateForm("amount", event.target.value)
                    }
                    placeholder={t("amountPlaceholder")}
                  />
                  {activeModal === "edit" && (
                    <small>
                      {t("amountCannotBeLess")}{" "}
                      {formatMoney(selectedDebt.paid)} {t("alreadyPaid")}
                    </small>
                  )}
                </div>

                <div className="form-group">
                  <label>{t("dueDate")}</label>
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
                  {t("cancel")}
                </button>
                <button type="submit" className="save-button" disabled={saving}>
                  {saving
                    ? t("saving")
                    : activeModal === "edit"
                      ? t("saveChanges")
                      : t("saveDebt")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeModal === "payment" && selectedDebt && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="transaction-modal debt-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>{t("recordPaymentTitle")}</h2>
                <p>
                  {selectedDebt.type === "owed"
                    ? `${t("receivedFrom")} ${selectedDebt.person}.`
                    : `${t("paidTo")} ${selectedDebt.person}.`}
                </p>
              </div>
              <button className="modal-close" onClick={closeModal}>
                <X size={19} />
              </button>
            </div>

            <div className="debt-payment-balance">
              <span>{t("remainingBalance")}</span>
              <strong>{formatMoney(getRemaining(selectedDebt))}</strong>
            </div>

            <form onSubmit={handlePaymentSubmit}>
              <div className="form-group">
                <label>
                  {t("paymentAmount")} ({currency})
                </label>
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
                  placeholder={t("paymentAmountPlaceholder")}
                />
              </div>

              <div className="form-group">
                <label>{t("paymentDate")}</label>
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
                <label>{t("noteOptional")}</label>
                <input
                  maxLength={250}
                  value={paymentForm.note}
                  onChange={(event) =>
                    updatePaymentForm("note", event.target.value)
                  }
                  placeholder={t("paymentDetails")}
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
                  {t("cancel")}
                </button>
                <button type="submit" className="save-button" disabled={saving}>
                  {saving ? t("saving") : t("confirmPayment")}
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
                <h2>{t("paymentHistory")}</h2>
                <p>
                  {selectedDebt.person} · {selectedDebt.description || t("debt")}
                </p>
              </div>
              <button className="modal-close" onClick={closeModal}>
                <X size={19} />
              </button>
            </div>

            <div className="debt-history-summary">
              <div>
                <span>{t("totalAmount")}</span>
                <strong>{formatMoney(selectedDebt.amount)}</strong>
              </div>
              <div>
                <span>{t("paid")}</span>
                <strong>{formatMoney(selectedDebt.paid)}</strong>
              </div>
              <div>
                <span>{t("remaining")}</span>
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
                      <span>{payment.note || t("paymentRecorded")}</span>
                    </div>
                    <time>{payment.date}</time>
                  </div>
                ))
              ) : (
                <div className="debt-history-empty">
                  <History size={28} />
                  <strong>{t("noPayments")}</strong>
                  <span>{t("noPaymentsDescription")}</span>
                </div>
              )}
            </div>

            <div className="modal-actions">
              <button className="save-button" onClick={closeModal}>
                {t("close")}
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
            <h2>{t("deleteQuestion")}</h2>
            <p>
              {t("deleteConfirmation")}{" "}
              <strong>{selectedDebt.person}</strong>?{" "}
              {t("historyDeleted")}
            </p>

            <div className="modal-actions">
              <button
                className="cancel-button"
                onClick={closeModal}
                disabled={saving}
              >
                {t("cancel")}
              </button>
              <button
                className="debt-confirm-delete"
                onClick={handleDelete}
                disabled={saving}
              >
                {saving ? t("deleting") : t("deleteDebt")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Debts;
