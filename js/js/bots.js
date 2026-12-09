
const Bots = {
    running: false,
    timer: null,
    stake: 1,
    interval: 10000,
    lastTradeTime: 0,
    maxTradesPerSession: 10,
    tradesThisSession: 0,

    start() {
        if (this.running) return;

        this.stake = Number(
            document.getElementById('bot-stake')?.value || 1
        );

        if (!Number.isFinite(this.stake) || this.stake <= 0) {
            this.notify('Enter a valid bot stake.');
            return;
        }

        this.running = true;
        this.tradesThisSession = 0;
        this.updateStatus('Running');

        this.timer = setInterval(() => {
            this.checkMarket();
        }, this.interval);

        this.notify('Paper bot started.');
    },

    stop() {
        this.running = false;
        clearInterval(this.timer);
        this.timer = null;
        this.updateStatus('Stopped');
        this.notify('Paper bot stopped.');
    },

    checkMarket() {
        if (!this.running) return;

        if (this.tradesThisSession >= this.maxTradesPerSession) {
            this.stop();
            this.notify('Session limit reached. Bot stopped.');
            return;
        }

        const now = Date.now();

        if (now - this.lastTradeTime < this.interval) return;

        const direction = Math.random() >= 0.5 ? 'CALL' : 'PUT';

        const trade = window.Trading?.placePaperTrade(
            direction,
            this.stake,
            1
        );

        if (trade) {
            this.tradesThisSession++;
            this.lastTradeTime = now;
        }
    },

    updateStatus(status) {
        const element = document.getElementById('bot-status');

        if (element) {
            element.textContent = status;
        }
    },

    notify(message) {
        if (window.showToast) {
            window.showToast(message);
        } else {
            alert(message);
        }
    }
};

window.Bots = Bots;
