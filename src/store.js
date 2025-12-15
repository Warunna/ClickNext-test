import { createStore } from "vuex";

const store = createStore({
  state: {
    transactions: [],
    amount: 1000000,
    cost: 0,
  },
  mutations: {
    setCost(state, value) {
      state.cost = value;
    },
    setAmount(state, newAmount) { 
      state.amount = newAmount;
    },
    addTransaction(state, newTransaction) {
      state.transactions.push(newTransaction);
    },
    updateTransaction(state, updatedTransaction) {
      const index = state.transactions.findIndex(
        (transaction) => transaction.id === updatedTransaction.id
      );
      if (index !== -1) {
        state.transactions.splice(index, 1, updatedTransaction);
      }
    },
    deleteTransaction(state, transactionId) {
      state.transactions = state.transactions.filter(
        (transaction) => transaction.id !== transactionId
      );
    },
  },
  getters: {
    getCost: (state) => state.cost,
    getCurrentAmount: (state) => state.amount,
    getAllTransactions: (state) => {
      return state.transactions;
    },
    getTransactionById: (state) => (transactionId) => {
      return state.transactions.find(
        (transaction) => transaction.id === transactionId
      );
    },
  },
  actions: {
    addTransaction({ commit }, newTransaction) {
      commit("addTransaction", newTransaction);
    },
    updateTransaction({ commit }, updatedTransaction) {
      commit("updateTransaction", updatedTransaction);
    },
    deleteTransaction({ commit }, transactionId) {
      commit("deleteTransaction", transactionId);
    },
    setCost({ commit }, value) {
      commit("setCost", value);
    },
    updateAmount({ commit }, newAmount) { 
      commit("setAmount", newAmount);
  },
}
});

export default store;
