
const Deriv = {
    appId: '1089',
    authorizeUrl: 'https://oauth.deriv.com/oauth2/authorize',
    account: null,

    login() {
        const redirectUri = window.location.origin;

        const url = new URL(this.authorizeUrl);

        url.searchParams.set('app_id', this.appId);
        url.searchParams.set('redirect_uri', redirectUri);

        window.location.href = url.toString();
    },

    logout() {
        this.account = null;

        localStorage.removeItem('dtraderpro_account');

        this.updateAccountDisplay();
    },

    setAccount(account) {
        if (!account || typeof account !== 'object') return;

        this.account = {
            loginid: account.loginid || '',
            currency: account.currency || '',
            balance: Number(account.balance || 0)
        };

        this.updateAccountDisplay();
    },

    updateAccountDisplay() {
        const account = this.account;

        const fields = {
            'account-loginid': account?.loginid || 'Not connected',
            'account-currency': account?.currency || '--',
            'account-balance': account
                ? account.balance.toFixed(2)
                : '--'
        };

        Object.entries(fields).forEach(([id, value]) => {
            const element = document.getElementById(id);

            if (element) element.textContent = value;
        });
    }
};

window.Deriv = Deriv;

document.addEventListener('DOMContentLoaded', () => {
    Deriv.updateAccountDisplay();
});
