/*=========================================================
    UJJAIN TRIP PLANNER
    auth.js

    PART 1A
    AUTHENTICATION FOUNDATION
=========================================================*/

"use strict";

/*=========================================================
    AUTHENTICATION SYSTEM
=========================================================*/

const Auth = {

    /*=====================================================
        CONFIGURATION
    =====================================================*/

    config: {

        minPasswordLength: 8,

        sessionKey: "ujjainUser",

        rememberKey: "rememberUser",

        apiBaseUrl: "http://localhost:5000/api"

    },

    /*=====================================================
        DOM ELEMENTS
    =====================================================*/

    elements: {

        loginForm: null,

        registerForm: null,

        nameInput: null,

        emailInput: null,

        phoneInput: null,

        passwordInput: null,

        confirmPasswordInput: null,

        rememberMe: null,

        togglePassword: null,

        submitButton: null,

        logoutButton: null,

        loader: null

    },

    /*=====================================================
        APPLICATION DATA
    =====================================================*/

    data: {

        currentUser: null,

        isLoggedIn: false,

        otp: null

    },

    /*=====================================================
        INITIALIZATION
    =====================================================*/

    init() {

        this.cacheDOM();

        this.restoreSession();

        this.bindEvents();

        this.hidePageLoader();

        console.log("Authentication System Initialized");

    },

    hidePageLoader() {
        const loader = document.getElementById("pageLoader");
        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            setTimeout(() => {
                loader.style.display = "none";
            }, 300);
        }
    },


    /*=====================================================
        CACHE DOM
    =====================================================*/

    cacheDOM() {

        this.elements.loginForm =

            document.querySelector("#loginForm");

        this.elements.registerForm =

            document.querySelector("#registerForm");

        this.elements.nameInput =

            document.querySelector("#name");

        this.elements.emailInput =

            document.querySelector("#email");

        this.elements.phoneInput =

            document.querySelector("#phone");

        this.elements.passwordInput =

            document.querySelector("#password");

        this.elements.confirmPasswordInput =

            document.querySelector("#confirmPassword");

        this.elements.rememberMe =

            document.querySelector("#rememberMe");

        this.elements.togglePassword =

            document.querySelector(".toggle-password");

        this.elements.submitButton =

            document.querySelector(".auth-submit");

        this.elements.logoutButton =

            document.querySelector("#logoutBtn");

        this.elements.loader =

            document.querySelector(".auth-loader");

    },

    /*=====================================================
        EVENT BINDINGS
    =====================================================*/

    bindEvents() {

        if (this.elements.loginForm) {

            this.elements.loginForm.addEventListener(

                "submit",

                (event) => {

                    event.preventDefault();

                    this.login();

                }

            );

        }

        if (this.elements.registerForm) {

            this.elements.registerForm.addEventListener(

                "submit",

                (event) => {

                    event.preventDefault();

                    this.register();

                }

            );

        }

        if (this.elements.togglePassword) {

            this.elements.togglePassword.addEventListener(

                "click",

                () => this.togglePassword()

            );

        }

        if (this.elements.logoutButton) {

            this.elements.logoutButton.addEventListener(

                "click",

                () => this.logout()

            );

        }

    },

    /*=====================================================
        SESSION RESTORE
    =====================================================*/

    restoreSession() {

        const session =

            localStorage.getItem(

                this.config.sessionKey

            );

        if (!session) return;

        this.data.currentUser =

            JSON.parse(session);

        this.data.isLoggedIn = true;

    }

};

/*=========================================================
    DOM READY
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        Auth.init();

    }

);

/*=========================================================
    END OF PART 1A
=========================================================*/

/*=========================================================
    PART 1B
    FORM VALIDATION & PASSWORD TOGGLE
=========================================================*/

Object.assign(Auth, {

    /*=====================================================
        EMAIL VALIDATION
    =====================================================*/

    validateEmail(email) {

        const pattern =

            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(email);

    },

    /*=====================================================
        PHONE VALIDATION
    =====================================================*/

    validatePhone(phone) {

        const pattern =

            /^[6-9]\d{9}$/;

        return pattern.test(phone);

    },

    /*=====================================================
        PASSWORD VALIDATION
    =====================================================*/

    validatePassword(password) {

        if (

            password.length <

            this.config.minPasswordLength

        ) {

            return {

                valid: false,

                message:

                "Password must contain at least 8 characters."

            };

        }

        const strongPassword =

            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

        if (!strongPassword.test(password)) {

            return {

                valid: false,

                message:

                "Password must include uppercase, lowercase, number and special character."

            };

        }

        return {

            valid: true,

            message: ""

        };

    },

    /*=====================================================
        TOGGLE PASSWORD
    =====================================================*/

    togglePassword() {

        if (!this.elements.passwordInput) return;

        const field =

            this.elements.passwordInput;

        const icon =

            this.elements.togglePassword;

        if (field.type === "password") {

            field.type = "text";

            if (icon)

                icon.innerHTML =

                '<i class="fas fa-eye-slash"></i>';

        }

        else {

            field.type = "password";

            if (icon)

                icon.innerHTML =

                '<i class="fas fa-eye"></i>';

        }

    },

    /*=====================================================
        REGISTER VALIDATION
    =====================================================*/

    validateRegistration() {

        const name =

            this.elements.nameInput?.value.trim();

        const email =

            this.elements.emailInput?.value.trim();

        const phone =

            this.elements.phoneInput?.value.trim();

        const password =

            this.elements.passwordInput?.value;

        const confirmPassword =

            this.elements.confirmPasswordInput?.value;

        if (!name) {

            alert("Please enter your name.");

            return false;

        }

        if (!this.validateEmail(email)) {

            alert("Enter a valid email address.");

            return false;

        }

        if (!this.validatePhone(phone)) {

            alert("Enter a valid 10-digit mobile number.");

            return false;

        }

        const passwordCheck =

            this.validatePassword(password);

        if (!passwordCheck.valid) {

            alert(passwordCheck.message);

            return false;

        }

        if (password !== confirmPassword) {

            alert("Passwords do not match.");

            return false;

        }

        return true;

    },

    /*=====================================================
        LOGIN VALIDATION
    =====================================================*/

    validateLogin() {

        const email =

            this.elements.emailInput?.value.trim();

        const password =

            this.elements.passwordInput?.value;

        if (!this.validateEmail(email)) {

            alert("Please enter a valid email.");

            return false;

        }

        if (!password) {

            alert("Password is required.");

            return false;

        }

        return true;

    }

});

/*=========================================================
    END OF PART 1B
=========================================================*/

/*=========================================================
    PART 1C
    USER REGISTRATION • LOGIN • SESSION MANAGEMENT
=========================================================*/

Object.assign(Auth, {

    /*=====================================================
        REGISTER USER
    =====================================================*/

    async register() {
        if (!this.validateRegistration()) return;

        const name = this.elements.nameInput.value.trim();
        const email = this.elements.emailInput.value.trim().toLowerCase();
        const phone = this.elements.phoneInput.value.trim();
        const password = this.elements.passwordInput.value;

        try {
            const response = await fetch(`${this.config.apiBaseUrl}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, phone, password })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || "Registration failed");
                return;
            }

            localStorage.setItem(this.config.sessionKey, JSON.stringify(data.user));
            localStorage.setItem("authToken", data.token);

            alert("Registration Successful!");
            this.clearForm();
            window.location.href = "dashboard.html";
        } catch (error) {
            console.error("Registration Error:", error);
            alert("An error occurred. Please try again.");
        }
    },

    /*=====================================================
        LOGIN USER
    =====================================================*/

    async login() {
        if (!this.validateLogin()) return;

        const email = this.elements.emailInput.value.trim().toLowerCase();
        const password = this.elements.passwordInput.value;

        try {
            const response = await fetch(`${this.config.apiBaseUrl}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.error || "Invalid Email or Password.");
                return;
            }

            this.data.currentUser = data.user;
            this.data.isLoggedIn = true;

            localStorage.setItem(this.config.sessionKey, JSON.stringify(data.user));
            localStorage.setItem("authToken", data.token);

            if (this.elements.rememberMe && this.elements.rememberMe.checked) {
                localStorage.setItem(this.config.rememberKey, email);
            }

            alert(`Welcome ${data.user.name}!`);
            window.location.href = "dashboard.html";
        } catch (error) {
            console.error("Login Error:", error);
            alert("An error occurred. Please try again.");
        }
    },

    /*=====================================================
        LOGOUT
    =====================================================*/

    logout() {
        if (!confirm("Are you sure you want to logout?")) return;

        localStorage.removeItem(this.config.sessionKey);
        localStorage.removeItem("authToken");
        this.data.currentUser = null;
        this.data.isLoggedIn = false;

        window.location.href = "login.html";
    },

    /*=====================================================
        CHECK LOGIN STATUS
    =====================================================*/

    isAuthenticated() {

        return this.data.isLoggedIn;

    },

    /*=====================================================
        GET CURRENT USER
    =====================================================*/

    getCurrentUser() {

        return this.data.currentUser;

    },

    /*=====================================================
        CLEAR FORM
    =====================================================*/

    clearForm() {

        if (this.elements.registerForm) {

            this.elements.registerForm.reset();

        }

        if (this.elements.loginForm) {

            this.elements.loginForm.reset();

        }

    }

});

/*=========================================================
    END OF PART 1C
=========================================================*/

/*=========================================================
    PART 1D
    OTP • PASSWORD RESET • PROFILE • API INTEGRATION
=========================================================*/

Object.assign(Auth, {

    /*=====================================================
        GENERATE OTP
    =====================================================*/

    generateOTP() {

        this.data.otp = Math.floor(

            100000 + Math.random() * 900000

        ).toString();

        console.log("OTP :", this.data.otp);

        alert(
            `Demo OTP: ${this.data.otp}\n\n(In production this will be sent by SMS/Email.)`
        );

        return this.data.otp;

    },

    /*=====================================================
        VERIFY OTP
    =====================================================*/

    verifyOTP(inputOTP) {

        return inputOTP === this.data.otp;

    },

    /*=====================================================
        FORGOT PASSWORD
    =====================================================*/

    forgotPassword() {

        const email = prompt("Enter your registered email");

        if (!email) return;

        const users = JSON.parse(

            localStorage.getItem("users")

        ) || [];

        const user = users.find(

            item =>

                item.email ===

                email.toLowerCase()

        );

        if (!user) {

            alert("No account found.");

            return;

        }

        this.generateOTP();

        const otp = prompt("Enter OTP");

        if (!this.verifyOTP(otp)) {

            alert("Invalid OTP");

            return;

        }

        const newPassword = prompt(

            "Enter New Password"

        );

        const check =

            this.validatePassword(newPassword);

        if (!check.valid) {

            alert(check.message);

            return;

        }

        user.password = newPassword;

        localStorage.setItem(

            "users",

            JSON.stringify(users)

        );

        alert("Password Updated Successfully");

    },

    /*=====================================================
        UPDATE PROFILE
    =====================================================*/

    updateProfile(data = {}) {

        if (!this.data.currentUser) return;

        let users = JSON.parse(

            localStorage.getItem("users")

        ) || [];

        const index = users.findIndex(

            item =>

                item.id ===

                this.data.currentUser.id

        );

        if (index === -1) return;

        users[index] = {

            ...users[index],

            ...data

        };

        this.data.currentUser = users[index];

        localStorage.setItem(

            "users",

            JSON.stringify(users)

        );

        localStorage.setItem(

            this.config.sessionKey,

            JSON.stringify(users[index])

        );

        alert("Profile Updated");

    },

    /*=====================================================
        ROUTE PROTECTION
    =====================================================*/

    protectRoute() {

        if (!this.isAuthenticated()) {

            window.location.href =

                "login.html";

        }

    },

    /*=====================================================
        API LOGIN
    =====================================================*/

    async loginAPI(email, password) {

        try {

            const response = await fetch(

                `${this.config.apiBaseUrl}/auth/login`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":

                        "application/json"

                    },

                    body: JSON.stringify({

                        email,

                        password

                    })

                }

            );

            return await response.json();

        }

        catch (error) {

            console.error(error);

        }

    },

    /*=====================================================
        API REGISTER
    =====================================================*/

    async registerAPI(user) {

        try {

            const response = await fetch(

                `${this.config.apiBaseUrl}/auth/register`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":

                        "application/json"

                    },

                    body: JSON.stringify(user)

                }

            );

            return await response.json();

        }

        catch (error) {

            console.error(error);

        }

    }

});

/*=========================================================
    AUTO ROUTE PROTECTION
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        if (

            window.location.pathname.includes(

                "dashboard"

            )

        ) {

            Auth.protectRoute();

        }

    }

);

/*=========================================================
    END OF AUTH.JS
=========================================================*/

console.log(`
=========================================
 Authentication Module Loaded
 Ujjain Trip Planner
=========================================
`);