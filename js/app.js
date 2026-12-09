
"use strict";

/* =================================
   DTRADERPRO MAIN APPLICATION
================================= */

const DTraderPro = {
    appName: "DTraderPro",
    version: "1.0.0",

    currentPage: "dashboard",

    init() {
        this.restoreSettings();
        this.setupNavigation();
        this.updateConnectionStatus();
        this.showPage("dashboard");

        console.log(
            `${this.appName} v${this.version} initialized`
        );
    },

    showPage(pageName) {
        const pages = document.querySelectorAll(".page");

        if (!document.getElementById(pageName)) {
            console.warn("Page not found:", pageName);
            return;
        }

        pages.forEach(page => {
            page.classList.remove("active");
        });

        document.getElementById(pageName)
            .classList.add("active");

        document.querySelectorAll("[data-page]")
            .forEach(item => {
                item.classList.toggle(
                    "active",
                    item.dataset.page === pageName
                );
            });

        this.currentPage = pageName;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        this.saveSettings();
    },

    setupNavigation() {
        document.querySelectorAll("[data-page]")
            .forEach(item => {
                item.addEventListener("click", () => {
                    this.showPage(item.dataset.page);
                });
            });
    },

    updateConnectionStatus() {
        const status =
            document.getElementById("connectionStatus");

        if (!status) return;

        status.textContent = "Market feed initializing";
    },

    saveSettings() {
        try {
            localStorage.setItem(
                "dtraderpro_settings",
                JSON.stringify({
                    currentPage: this.currentPage
                })
            );
        } catch (error) {
            console.warn("Settings could not be saved.");
        }
    },

    restoreSettings() {
        try {
            const saved = JSON.parse(
                localStorage.getItem("dtraderpro_settings")
            );

            if (saved && saved.currentPage) {
                this.currentPage = saved.currentPage;
            }
        } catch (error) {
            this.currentPage = "dashboard";
        }
    },

    notify(message) {
        let toast = document.getElementById("dtraderToast");

        if (!toast) {
            toast = document.createElement("div");
            toast.id = "dtraderToast";
            toast.className = "toast";
            document.body.appendChild(toast);
        }

        toast.textContent = message;
        toast.style.display = "block";

        clearTimeout(this.toastTimer);

        this.toastTimer = setTimeout(() => {
            toast.style.display = "none";
        }, 3000);
    }
};

/* Compatibility with existing HTML buttons */

function showPage(pageName) {
    DTraderPro.showPage(pageName);
}

function showToast(message) {
    DTraderPro.notify(message);
}

/* Start application */

document.addEventListener("DOMContentLoaded", () => {
    DTraderPro.init();
});

/* Export for other modules */

window.DTraderPro = DTraderPro;
window.showPage = showPage;
window.showToast = showToast;
