
import { useLanguage } from "../i18n/LanguageContext";

const categoryTranslations = {
  en: {
    Food: "Food",
    Shopping: "Shopping",
    Transport: "Transport",
    Entertainment: "Entertainment",
    Bills: "Bills",
    Health: "Health",
    Education: "Education",
    Other: "Other",
  },
  fa: {
    Food: "غذا",
    Shopping: "خرید",
    Transport: "حمل‌ونقل",
    Entertainment: "سرگرمی",
    Bills: "قبض‌ها",
    Health: "سلامتی",
    Education: "آموزش",
    Other: "سایر",
  },
  ps: {
    Food: "خواړه",
    Shopping: "پېرودنه",
    Transport: "ترانسپورټ",
    Entertainment: "ساتېري",
    Bills: "بلونه",
    Health: "روغتیا",
    Education: "زده کړه",
    Other: "نور",
  },
};

function CategoryItem({
  category,
  amount,
  percentage,
  currency,
}) {
  const { language } = useLanguage();

  const translatedCategory =
    categoryTranslations[language]?.[category] || category;

  return (
    <div
      className="category-item"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="category-left">
        <div className="category-dot"></div>

        <div>
          <strong>{translatedCategory}</strong>

          <span>
            {amount.toLocaleString()} {currency}
          </span>
        </div>
      </div>

      <span className="category-percentage">
        {Math.round(percentage)}%
      </span>
    </div>
  );
}

export default CategoryItem;
