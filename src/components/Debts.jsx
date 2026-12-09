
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
} from "lucide-react";
import { useState } from "react";
import "./Debts.css";

const initialDebts = [
  {
    id: 1,
    person: "Ahmad",
    description: "Personal loan",
    type: "owed",
    amount: 15000,
    paid: 5000,
    dueDate: "2026-12-20",
  },
  {
    id: 2,
    person: "Mohammad",
    description: "Borrowed money",
    type: "owe",
    amount: 10000,
    paid: 3000,
    dueDate: "2026-12-15",
  },
  {
    id: 3,
    person: "Farid",
    description: "Business payment",
    type: "owed",
    amount: 8000,
    paid: 0,
    dueDate: "2026-11-25",
  },
];

function Debts({ currency = "AFN" }) {
  const [debts, setDebts] = useState(initialDebts);
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    person: "",
    description: "",
    type: "owed",
    amount: "",
    dueDate: "",
  });

  const formatMoney = (amount) =>
    new Intl.NumberFormat("en-US", {
      maximumFractionDigits: 0,
    }).format(amount) + ` ${currency}`;

  const totalOwed = debts
    .filter((debt) => debt.type === "owed")
    .reduce((sum, debt) => sum + debt.amount - debt.paid, 0);

  const totalOwe = debts
    .filter((debt) => debt.type === "owe")
    .reduce((sum, debt) => sum + debt.amount - debt.paid, 0);

  const overdueDebts = debts.filter(
    (debt) =>
      debt.dueDate &&
      new Date(`${debt.dueDate}T00:00:00`) < new Date(new Date().toDateString()) &&
      debt.amount > debt.paid
  ).length;

  const filteredDebts = debts.filter((debt) => {
    const matchesTab =
      activeTab === "all" || debt.type === activeTab;

    const matchesSearch =
      debt.person.toLowerCase().includes(search.toLowerCase()) ||
      debt.description.toLowerCase().includes(search.toLowerCase());

    return matchesTab && matchesSearch;
  });

  const handleSubmit = (event) => {
    event.preventDefault();

    const newDebt = {
      id: Date.now(),
      ...formData,
      amount: Number(formData.amount),
      paid: 0,
    };

    setDebts((current) => [newDebt, ...current]);

    setFormData({
      person: "",
      description: "",
      type: "owed",
      amount: "",
      dueDate: "",
    });

    setIsModalOpen(false);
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

        <button
          className="add-button"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={17} />
          <span>Add New Debt</span>
        </button>
      </div>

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
          <span className="debt-count">{filteredDebts.length} Records</span>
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
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredDebts.map((debt) => {
                const remaining = debt.amount - debt.paid;
                const isOverdue =
                  debt.dueDate &&
                  new Date(`${debt.dueDate}T00:00:00`) < new Date(new Date().toDateString()) &&
                  remaining > 0;

                const status =
                  remaining === 0
                    ? "Paid"
                    : isOverdue
                      ? "Overdue"
                      : "Pending";

                return (
                  <tr key={debt.id}>
                    <td>
                      <div className="debt-person">
                        <div className={`debt-person-avatar ${debt.type}`}>
                          {debt.person.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <strong>{debt.person}</strong>
                          <span>{debt.description}</span>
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
                    <td className="debt-paid">{formatMoney(debt.paid)}</td>
                    <td className="debt-remaining">{formatMoney(remaining)}</td>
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
                      <button className="debt-more-button" title="More options">
                        <MoreHorizontal size={19} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredDebts.length === 0 && (
            <div className="debts-empty">
              <HandCoins size={30} />
              <strong>No debts found</strong>
              <span>Try changing your search or add a new debt.</span>
            </div>
          )}
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="transaction-modal debt-modal">
            <div className="modal-header">
              <div>
                <h2>Add New Debt</h2>
                <p>Enter the details of your debt.</p>
              </div>
              <button
                className="modal-close"
                onClick={() => setIsModalOpen(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Person Name</label>
                <input
                  required
                  value={formData.person}
                  onChange={(event) =>
                    setFormData({ ...formData, person: event.target.value })
                  }
                  placeholder="Enter person's name"
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <input
                  value={formData.description}
                  onChange={(event) =>
                    setFormData({ ...formData, description: event.target.value })
                  }
                  placeholder="What is this debt for?"
                />
              </div>

              <div className="form-group">
                <label>Debt Type</label>
                <select
                  value={formData.type}
                  onChange={(event) =>
                    setFormData({ ...formData, type: event.target.value })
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
                    min="0.01"
                    step="0.01"
                    value={formData.amount}
                    onChange={(event) =>
                      setFormData({ ...formData, amount: event.target.value })
                    }
                    placeholder="0.00"
                  />
                </div>

                <div className="form-group">
                  <label>Due Date</label>
                  <input
                    type="date"
                    value={formData.dueDate}
                    onChange={(event) =>
                      setFormData({ ...formData, dueDate: event.target.value })
                    }
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="save-button">
                  Save Debt
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Debts;
