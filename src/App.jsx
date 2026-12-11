
import { useEffect, useState } from "react";
import { api } from "./lib/api";
import { LanguageProvider } from "./i18n/LanguageContext";

import Login from "./components/Login";
import Notification from "./components/Notification";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import SummaryCards from "./components/SummaryCards";
import RecentTransactions from "./components/RecentTransactions";
import ExpenseCategories from "./components/ExpenseCategories";
import TransactionModal from "./components/TransactionModal";
import DeleteModal from "./components/DeleteModal";
import Settings from "./components/Settings";
import Budgets from "./components/Budgets";
import Reports from "./components/Reports";
import Debts from "./components/Debts";

const normalizeTransaction = (transaction) => ({
  ...transaction,
  amount: Number(transaction.amount),
  date: new Date(transaction.date).toISOString().split("T")[0],
});

const notificationTranslations = {
  en: {
    welcome: (name) => `Welcome ${name}! You are logged in.`,
    logout: "You have been logged out.",
    added: (title) => `"${title}" was added successfully.`,
    updated: (title) => `"${title}" was updated successfully.`,
    deleted: (title) => `"${title}" was deleted successfully.`,
    loading: "Loading transactions...",
    loadingApp: "Loading ExpenseFlow...",
  },
  fa: {
    welcome: (name) => `خوش آمدید ${name}! ورود شما موفقانه انجام شد.`,
    logout: "شما از حساب خود خارج شدید.",
    added: (title) => `تراکنش «${title}» با موفقیت اضافه شد.`,
    updated: (title) => `تراکنش «${title}» با موفقیت ویرایش شد.`,
    deleted: (title) => `تراکنش «${title}» با موفقیت حذف شد.`,
    loading: "در حال بارگذاری تراکنش‌ها...",
    loadingApp: "در حال بارگذاری ExpenseFlow...",
  },
  ps: {
    welcome: (name) => `ښه راغلاست ${name}! تاسو بریالي ننوتل.`,
    logout: "تاسو له خپل حساب څخه ووتلئ.",
    added: (title) => `راکړه ورکړه «${title}» په بریالیتوب اضافه شوه.`,
    updated: (title) => `راکړه ورکړه «${title}» په بریالیتوب بدله شوه.`,
    deleted: (title) => `راکړه ورکړه «${title}» په بریالیتوب حذف شوه.`,
    loading: "د راکړو ورکړو د بارولو په حال کې...",
    loadingApp: "ExpenseFlow د بارولو په حال کې...",
  },
};

function App() {
  const [user, setUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  const [transactions, setTransactions] = useState([]);
  const [isTransactionsLoading, setIsTransactionsLoading] = useState(false);

  const [notification, setNotification] = useState(null);

  const [notifications, setNotifications] = useState(() => {
    const savedNotifications = localStorage.getItem("notifications");

    try {
      return savedNotifications ? JSON.parse(savedNotifications) : [];
    } catch {
      return [];
    }
  });

  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingTransaction, setDeletingTransaction] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: new Date().toISOString().split("T")[0],
  });

  const [settings, setSettings] = useState(() => {
    const savedSettings = localStorage.getItem("settings");

    const defaultSettings = {
      name: "",
      currency: "AFN",
      theme: "dark",
      language: "en",
      profileImage: "",
      notifications: {
        transactions: true,
        budgets: true,
        debts: true,
        reminders: false,
      },
    };

    try {
      return savedSettings
        ? {
            ...defaultSettings,
            ...JSON.parse(savedSettings),
            notifications: {
              ...defaultSettings.notifications,
              ...(JSON.parse(savedSettings).notifications || {}),
            },
          }
        : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const currentLanguage = ["en", "fa", "ps"].includes(settings.language)
    ? settings.language
    : "en";

  const notificationText =
    notificationTranslations[currentLanguage] ||
    notificationTranslations.en;

  const showNotification = (message, type = "success") => {
    const newNotification = {
      id: Date.now(),
      message,
      type,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      read: false,
    };

    setNotification(newNotification);

    setNotifications((currentNotifications) => [
      newNotification,
      ...currentNotifications,
    ]);
  };

  const handleLanguageChange = (language) => {
    if (!["en", "fa", "ps"].includes(language)) return;

    setSettings((currentSettings) => ({
      ...currentSettings,
      language,
    }));

    setIsNotificationOpen(false);
  };

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.auth.me();
        setUser(response.data.user);
      } catch {
        setUser(null);
      } finally {
        setIsAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setIsTransactionsLoading(false);
      return;
    }

    let cancelled = false;

    const loadTransactions = async () => {
      try {
        setIsTransactionsLoading(true);

        const response = await api.transactions.getAll();

        if (!cancelled) {
          setTransactions(
            response.data.transactions.map(normalizeTransaction),
          );
        }
      } catch (error) {
        if (!cancelled) {
          showNotification(error.message, "error");
        }
      } finally {
        if (!cancelled) {
          setIsTransactionsLoading(false);
        }
      }
    };

    loadTransactions();

    return () => {
      cancelled = true;
    };
  }, [user?.id]);

  useEffect(() => {
    localStorage.setItem("settings", JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (user) {
      setSettings((currentSettings) => ({
        ...currentSettings,
        name: `${user.firstName} ${user.lastName}`,
      }));
    }
  }, [user]);

  useEffect(() => {
    document.body.classList.toggle(
      "light-theme",
      settings.theme === "light",
    );
  }, [settings.theme]);

  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification(null);
    }, 3500);

    return () => clearTimeout(timer);
  }, [notification]);

  const handleLogin = (newUser) => {
    setUser(newUser);
    setActivePage("dashboard");

    setSearch("");
    setTypeFilter("all");
    setCategoryFilter("all");

    const fullName = `${newUser.firstName} ${newUser.lastName}`;

    showNotification(notificationText.welcome(fullName), "login");
  };

  const handleLogout = async () => {
    try {
      await api.auth.logout();

      setUser(null);
      setTransactions([]);

      setActivePage("dashboard");
      setSearch("");
      setTypeFilter("all");
      setCategoryFilter("all");

      setIsNotificationOpen(false);

      showNotification(notificationText.logout, "logout");
    } catch (error) {
      showNotification(error.message, "error");
    }
  };

  const openAddModal = () => {
    setEditingTransaction(null);

    setFormData({
      title: "",
      amount: "",
      type: "expense",
      category: "Food",
      date: new Date().toISOString().split("T")[0],
    });

    setIsModalOpen(true);
  };

  const openEditModal = (id) => {
    const transaction = transactions.find((item) => item.id === id);

    if (!transaction) return;

    setEditingTransaction(transaction);

    setFormData({
      title: transaction.title,
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      date: transaction.date,
    });

    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const transactionData = {
      title: formData.title.trim(),
      amount: Number(formData.amount),
      type: formData.type,
      category: formData.category,
      date: formData.date,
    };

    try {
      if (editingTransaction) {
        const response = await api.transactions.update(
          editingTransaction.id,
          transactionData,
        );

        const updatedTransaction = normalizeTransaction(
          response.data.transaction,
        );

        setTransactions((currentTransactions) =>
          currentTransactions.map((transaction) =>
            transaction.id === updatedTransaction.id
              ? updatedTransaction
              : transaction,
          ),
        );

        showNotification(
          notificationText.updated(transactionData.title),
          "edit",
        );
      } else {
        const response = await api.transactions.create(transactionData);

        const newTransaction = normalizeTransaction(
          response.data.transaction,
        );

        setTransactions((currentTransactions) => [
          newTransaction,
          ...currentTransactions,
        ]);

        showNotification(
          notificationText.added(transactionData.title),
          "success",
        );
      }

      closeModal();
    } catch (error) {
      showNotification(error.message, "error");
    }
  };

  const openDeleteModal = (id) => {
    const transaction = transactions.find((item) => item.id === id);

    if (!transaction) return;

    setDeletingTransaction(transaction);
    setIsDeleteModalOpen(true);
  };

  const deleteTransaction = async () => {
    if (!deletingTransaction) return;

    try {
      await api.transactions.delete(deletingTransaction.id);

      const deletedTitle = deletingTransaction.title;

      setTransactions((currentTransactions) =>
        currentTransactions.filter(
          (transaction) => transaction.id !== deletingTransaction.id,
        ),
      );

      setIsDeleteModalOpen(false);
      setDeletingTransaction(null);

      showNotification(
        notificationText.deleted(deletedTitle),
        "delete",
      );
    } catch (error) {
      showNotification(error.message, "error");
    }
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletingTransaction(null);
  };

  const clearNotifications = () => {
    setNotifications([]);
    setIsNotificationOpen(false);
  };

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch = transaction.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      typeFilter === "all" || transaction.type === typeFilter;

    const matchesCategory =
      categoryFilter === "all" ||
      transaction.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });

  const totalIncome = transactions.reduce((total, transaction) => {
    return transaction.type === "income"
      ? total + transaction.amount
      : total;
  }, 0);

  const totalExpenses = transactions.reduce((total, transaction) => {
    return transaction.type === "expense"
      ? total + transaction.amount
      : total;
  }, 0);

  const balance = totalIncome - totalExpenses;
  const totalTransactions = transactions.length;

  return (
    <LanguageProvider language={currentLanguage}>
      <>
        {isAuthLoading ? (
          <div className="login-page">
            <div className="login-card">
              <p>{notificationText.loadingApp}</p>
            </div>
          </div>
        ) : (
          <>
            <Notification
              notification={notification}
              onClose={() => setNotification(null)}
            />

            {!user ? (
              <Login onLogin={handleLogin} />
            ) : (
              <div className="app">
                <Sidebar
                  activePage={activePage}
                  setActivePage={setActivePage}
                  name={settings.name}
                  profileImage={settings.profileImage}
                  onLogout={handleLogout}
                  language={currentLanguage}
                />

                <main className="main">
                  <Topbar
                    onAdd={openAddModal}
                    name={settings.name}
                    notifications={notifications}
                    isNotificationOpen={isNotificationOpen}
                    setIsNotificationOpen={setIsNotificationOpen}
                    onClearNotifications={clearNotifications}
                    onLanguageChange={handleLanguageChange}
                  />

                  {isTransactionsLoading && (
                    <p role="status">{notificationText.loading}</p>
                  )}

                  {activePage === "dashboard" && (
                    <>
                      <SummaryCards
                        totalIncome={totalIncome}
                        totalExpenses={totalExpenses}
                        balance={balance}
                        totalTransactions={totalTransactions}
                        currency={settings.currency}
                      />

                      <section className="dashboard-grid">
                        <RecentTransactions
                          transactions={filteredTransactions}
                          deleteTransaction={openDeleteModal}
                          editTransaction={openEditModal}
                          search={search}
                          setSearch={setSearch}
                          typeFilter={typeFilter}
                          setTypeFilter={setTypeFilter}
                          categoryFilter={categoryFilter}
                          setCategoryFilter={setCategoryFilter}
                          currency={settings.currency}
                        />

                        <div className="right-column">
                          <ExpenseCategories
                            transactions={transactions}
                            totalExpenses={totalExpenses}
                            currency={settings.currency}
                          />
                        </div>
                      </section>
                    </>
                  )}

                  {activePage === "transactions" && (
                    <RecentTransactions
                      transactions={filteredTransactions}
                      deleteTransaction={openDeleteModal}
                      editTransaction={openEditModal}
                      search={search}
                      setSearch={setSearch}
                      typeFilter={typeFilter}
                      setTypeFilter={setTypeFilter}
                      categoryFilter={categoryFilter}
                      setCategoryFilter={setCategoryFilter}
                      currency={settings.currency}
                    />
                  )}

                  {activePage === "categories" && (
                    <ExpenseCategories
                      transactions={transactions}
                      totalExpenses={totalExpenses}
                      currency={settings.currency}
                    />
                  )}

                  {activePage === "budgets" && (
                    <Budgets
                      currency={settings.currency}
                      onNotify={showNotification}
                    />
                  )}

                  {activePage === "debts" && (
                    <Debts currency={settings.currency} />
                  )}

                  {activePage === "reports" && <Reports />}

                  {activePage === "settings" && (
                    <Settings
                      settings={settings}
                      setSettings={setSettings}
                      onNotify={showNotification}
                    />
                  )}
                </main>

                <TransactionModal
                  isOpen={isModalOpen}
                  onClose={closeModal}
                  formData={formData}
                  setFormData={setFormData}
                  onSubmit={handleSubmit}
                  isEditing={Boolean(editingTransaction)}
                />

                <DeleteModal
                  isOpen={isDeleteModalOpen}
                  onClose={closeDeleteModal}
                  onConfirm={deleteTransaction}
                  transaction={deletingTransaction}
                />
              </div>
            )}
          </>
        )}
      </>
    </LanguageProvider>
  );
}

export default App;
