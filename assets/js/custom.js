function yekbunApp() {
    return {
        // UI State
        mobileMenuOpen: false,
        selectedLanguage: 'English',
        showLoginModal: false,
        showOtpModal: false,
        showUserDashboard: false,
        showChargeModal: false,
        showUpgradeModal: false,

        // Form Data
        loginEmail: '',
        otpCode: '',
        selectedZerPackage: 100,
        selectedUpgradePlan: '',

        // User Data
        user: {
            isLoggedIn: false,
            email: '',
            plan: 'basic',
            zerBalance: 0,
            subscriptionActive: false,
            transactions: []
        },

        // Plans Data
        availablePlans: [
            { name: 'basic', price: 9, features: 'Basic features, 100 ZER credits' },
            { name: 'pro', price: 29, features: 'Premium features, 500 ZER credits' },
            { name: 'enterprise', price: 99, features: 'All features, Unlimited ZER credits' }
        ],

        // Alert System
        alert: {
            show: false,
            type: 'success',
            message: ''
        },

        // Methods
        showAlert(type, message) {
            this.alert = { show: true, type, message };
            setTimeout(() => {
                this.alert.show = false;
            }, 5000);
        },

        handleLogin() {
            if (this.loginEmail) {
                this.showLoginModal = false;
                this.showOtpModal = true;
                // Simulate OTP sending
                this.showAlert('success', 'Verification code sent to your email');
            }
        },

        handleOtpVerification() {
            if (this.otpCode && this.otpCode.length === 6) {
                // Simulate successful login
                this.user = {
                    isLoggedIn: true,
                    email: this.loginEmail,
                    plan: 'basic',
                    zerBalance: 50,
                    subscriptionActive: true,
                    transactions: [
                        { id: 1, description: 'Account upgrade to Pro', amount: -29, date: '2025-12-18' },
                        { id: 2, description: 'Zer purchase', amount: 100, date: '2025-12-17' },
                        { id: 3, description: 'Welcome bonus', amount: 50, date: '2025-12-15' }
                    ]
                };
                this.showOtpModal = false;
                this.showAlert('success', 'Welcome back! You are now logged in.');
                this.otpCode = '';
            } else {
                this.showAlert('error', 'Invalid verification code');
            }
        },

        resendOtp() {
            this.showAlert('success', 'New verification code sent to your email');
        },

        logout() {
            this.user = {
                isLoggedIn: false,
                email: '',
                plan: 'basic',
                zerBalance: 0,
                subscriptionActive: false,
                transactions: []
            };
            this.showAlert('success', 'You have been logged out successfully');
        },

        selectPlan(plan) {
            if (!this.user.isLoggedIn) {
                this.showLoginModal = true;
                return;
            }
            this.selectedUpgradePlan = plan;
            this.showUpgradeModal = true;
        },

        upgradeAccount() {
            if (!this.selectedUpgradePlan) return;

            const plan = this.availablePlans.find(p => p.name === this.selectedUpgradePlan);

            // Check if user has enough balance
            if (this.user.zerBalance < plan.price * 10) { // Assuming 1$ = 10 ZER
                this.showAlert('error', 'Insufficient ZER balance. Please purchase more ZER credits.');
                this.showUpgradeModal = false;
                this.showChargeModal = true;
                return;
            }

            this.user.plan = this.selectedUpgradePlan;
            this.user.zerBalance -= plan.price * 10;
            this.user.transactions.unshift({
                id: Date.now(),
                description: `Account upgrade to ${this.selectedUpgradePlan}`,
                amount: -plan.price * 10,
                date: new Date().toISOString().split('T')[0]
            });

            this.showUpgradeModal = false;
            this.showAlert('success', `Account successfully upgraded to ${this.selectedUpgradePlan} plan!`);
        },

        purchaseZer() {
            if (!this.user.isLoggedIn) {
                this.showLoginModal = true;
                return;
            }

            // Simulate successful purchase
            this.user.zerBalance += this.selectedZerPackage;
            this.user.transactions.unshift({
                id: Date.now(),
                description: `ZER purchase (${this.selectedZerPackage} credits)`,
                amount: this.selectedZerPackage,
                date: new Date().toISOString().split('T')[0]
            });

            this.showChargeModal = false;
            this.showAlert('success', `Successfully purchased ${this.selectedZerPackage} ZER credits!`);
        },

        toggleSubscription() {
            this.user.subscriptionActive = !this.user.subscriptionActive;
            const action = this.user.subscriptionActive ? 'activated' : 'deactivated';
            this.showAlert('success', `Subscription ${action} successfully!`);
        }
    }
}