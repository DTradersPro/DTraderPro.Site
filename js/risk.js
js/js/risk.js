
const Risk = {
    settings: {
        maxStake: 5,
        maxDailyLoss: 20,
        maxTrades: 20
    },

    getDailyTrades() {
        const today = new Date().toDateString();

        return (window.Trading?.trades || []).filter(trade =>
            new Date(trade.createdAt).toDateString() === today
        );
    },

    getDailyLoss() {
        return this.getDailyTrades().reduce((total, trade) => {
            return total + Math.max(0, -Number(trade.profit || 0));
        }, 0);
    },

    canTrade(stake) {
        stake = Number(stake);

        if (!Number.isFinite(stake) || stake <= 0) {
            return { allowed: false, reason: 'Invalid stake.' };
        }

        if (stake > this.settings.maxStake) {
            return {
                allowed: false,
                reason: 'Stake exceeds your maximum stake.'
            };
        }

        if (this.getDailyTrades().length >= this.settings.maxTrades) {
            return {
                allowed: false,
                reason: 'Daily trade limit reached.'
            };
        }

        if (this.getDailyLoss() >= this.settings.maxDailyLoss) {
            return {
                allowed: false,
                reason: 'Daily loss limit reached.'
            };
        }

        return { allowed: true, reason: 'Risk checks passed.' };
    },

    updateSettings(maxStake, maxDailyLoss, maxTrades) {
        const values = {
            maxStake: Number(maxStake),
            maxDailyLoss: Number(maxDailyLoss),
            maxTrades: Number(maxTrades)
        };

        if (
            !Object.values(values).every(Number.isFinite) ||
            values.maxStake <= 0 ||
            values.maxDailyLoss <= 0 ||
            values.maxTrades < 1
        ) {
            return false;
        }

        this.settings = values;

        localStorage.setItem(
            'dtraderpro_risk',
            JSON.stringify(this.settings)
        );

        return true;
    },

    loadSettings() {
        try {
            const saved = JSON.parse(
                localStorage.getItem('dtraderpro_risk')
            );

            if (saved) {
                this.settings = { ...this.settings, ...saved };
            }
        } catch (error) {
            console.error('Could not load risk settings:', error);
        }
    }
};

window.Risk = Risk;

document.addEventListener('DOMContentLoaded', () => {
    Risk.loadSettings();
});
