
import { useState } from "react";
import {
  Lock,
  User,
  Wallet,
  Eye,
  EyeOff,
  LogIn,
  Mail,
  UserPlus,
} from "lucide-react";
import { api } from "../lib/api";
import { useLanguage } from "../i18n/LanguageContext";

const translations = {
  en: {
    createAccount: "Create account",
    welcome: "Welcome back",
    createDescription: "Create your account to get started",
    loginDescription: "Enter your details to access your account",
    firstName: "First Name",
    lastName: "Last Name",
    firstNamePlaceholder: "First name",
    lastNamePlaceholder: "Last name",
    email: "Email",
    emailPlaceholder: "Enter your email",
    password: "Password",
    passwordPlaceholder: "Enter your password",
    fillFields: "Please fill in all fields.",
    somethingWrong: "Something went wrong.",
    wait: "Please wait...",
    createButton: "Create Account",
    login: "Login",
    register: "Register",
    alreadyHaveAccount: "Already have an account?",
    noAccount: "Don't have an account?",
    showPassword: "Show password",
    hidePassword: "Hide password",
  },
  fa: {
    createAccount: "ایجاد حساب کاربری",
    welcome: "خوش آمدید",
    createDescription: "برای شروع حساب کاربری خود را ایجاد کنید",
    loginDescription: "برای ورود به حساب کاربری اطلاعات خود را وارد کنید",
    firstName: "نام",
    lastName: "نام خانوادگی",
    firstNamePlaceholder: "نام خود را وارد کنید",
    lastNamePlaceholder: "نام خانوادگی خود را وارد کنید",
    email: "ایمیل",
    emailPlaceholder: "ایمیل خود را وارد کنید",
    password: "رمز عبور",
    passwordPlaceholder: "رمز عبور خود را وارد کنید",
    fillFields: "لطفاً تمام فیلدها را تکمیل کنید.",
    somethingWrong: "مشکلی رخ داده است.",
    wait: "لطفاً منتظر بمانید...",
    createButton: "ایجاد حساب",
    login: "ورود",
    register: "ثبت‌نام",
    alreadyHaveAccount: "از قبل حساب کاربری دارید؟",
    noAccount: "حساب کاربری ندارید؟",
    showPassword: "نمایش رمز عبور",
    hidePassword: "پنهان کردن رمز عبور",
  },
  ps: {
    createAccount: "حساب جوړ کړئ",
    welcome: "بېرته ښه راغلاست",
    createDescription: "د پیل لپاره خپل حساب جوړ کړئ",
    loginDescription: "خپل حساب ته د ننوتلو لپاره معلومات ولیکئ",
    firstName: "لومړی نوم",
    lastName: "تخلص",
    firstNamePlaceholder: "خپل لومړی نوم ولیکئ",
    lastNamePlaceholder: "خپل تخلص ولیکئ",
    email: "برېښنالیک",
    emailPlaceholder: "خپل برېښنالیک ولیکئ",
    password: "پټ نوم",
    passwordPlaceholder: "خپل پټ نوم ولیکئ",
    fillFields: "مهرباني وکړئ ټول ځایونه ډک کړئ.",
    somethingWrong: "یوه ستونزه رامنځته شوه.",
    wait: "مهرباني وکړئ انتظار وکړئ...",
    createButton: "حساب جوړ کړئ",
    login: "ننوتل",
    register: "راجستر کول",
    alreadyHaveAccount: "مخکې حساب لرئ؟",
    noAccount: "حساب نه لرئ؟",
    showPassword: "پټ نوم ښکاره کړئ",
    hidePassword: "پټ نوم پټ کړئ",
  },
};

function Login({ onLogin }) {
  const { language } = useLanguage();
  const text = translations[language] || translations.en;

  const [isRegister, setIsRegister] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !email.trim() ||
      !password ||
      (isRegister && (!firstName.trim() || !lastName.trim()))
    ) {
      setError(text.fillFields);
      return;
    }

    try {
      setLoading(true);

      if (isRegister) {
        await api.auth.register({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: email.trim(),
          password,
        });
      }

      const response = await api.auth.login({
        email: email.trim(),
        password,
      });

      onLogin(response.data.user);
    } catch (err) {
      setError(err.message || text.somethingWrong);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setIsRegister((current) => !current);
    setError("");
  };

  return (
    <div
      className="login-page"
      dir={language === "en" ? "ltr" : "rtl"}
    >
      <div className="login-card">
        <div className="login-logo">
          <div className="login-logo-icon">
            <Wallet size={25} />
          </div>
          <span>ExpenseFlow</span>
        </div>

        <div className="login-header">
          <h1>
            {isRegister ? text.createAccount : text.welcome}
          </h1>

          <p>
            {isRegister
              ? text.createDescription
              : text.loginDescription}
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {isRegister && (
            <div className="login-name-row">
              <div className="login-field">
                <label>{text.firstName}</label>
                <div className="login-input">
                  <User size={17} />
                  <input
                    type="text"
                    placeholder={text.firstNamePlaceholder}
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="login-field">
                <label>{text.lastName}</label>
                <div className="login-input">
                  <User size={17} />
                  <input
                    type="text"
                    placeholder={text.lastNamePlaceholder}
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
          )}

          <div className="login-field">
            <label>{text.email}</label>
            <div className="login-input">
              <Mail size={17} />
              <input
                type="email"
                placeholder={text.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="login-field">
            <label>{text.password}</label>
            <div className="login-input">
              <Lock size={17} />
              <input
                type={showPassword ? "text" : "password"}
                placeholder={text.passwordPlaceholder}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={
                  showPassword
                    ? text.hidePassword
                    : text.showPassword
                }
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>

          {error && <p className="login-error">{error}</p>}

          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {isRegister ? (
              <UserPlus size={18} />
            ) : (
              <LogIn size={18} />
            )}

            {loading
              ? text.wait
              : isRegister
                ? text.createButton
                : text.login}
          </button>

          <p className="login-switch">
            {isRegister
              ? text.alreadyHaveAccount
              : text.noAccount}{" "}
            <button type="button" onClick={switchMode}>
              {isRegister ? text.login : text.register}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
