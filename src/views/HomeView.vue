<template>
  <div class="container py-4">

    <div class="mx-auto" style="max-width: 520px;">
      <div class="card-body">

        <h5 class="card-title text-center mb-4" style="padding: auto;">
          จำนวนเงินคงเหลือ {{ formatAmount }} บาท
        </h5> 

        <div class="card-title text-start mb-3">
          <label class="form-label" style="max-width: 200px; margin-left: 150px; padding-top: 50px;">จำนวนเงิน *</label>
          <input type="number" class="form-control" style="max-width: 200px; margin: auto;" placeholder="กรอกจำนวนเงิน"
            v-model.number="cost" min="0" max="100000" />
        </div>

        <div class="d-flex gap-2 justify-content-center">
          <button class="btn btn-success px-4" @click="showPopup = true; transactionType = 'ฝาก'">
            ฝากเงิน
          </button>

          <button class="btn btn-danger px-4" @click="showPopup = true; transactionType = 'ถอน'">
            ถอนเงิน
          </button>
        </div>

      </div>
    </div>

    <div v-if="showPopup">
      <div class="modal-backdrop fade show"></div>

      <div class="modal fade show d-block" tabindex="-1" role="dialog" aria-modal="true">
        <div class="modal-dialog modal-dialog-centered" role="document">
          <div class="modal-content">

            <div class="modal-header">
              <h5 class="modal-title">ยืนยันการฝาก-ถอน</h5>
              <button type="button" class="btn-close" @click="showPopup = false"></button>
            </div>

            <div class="modal-body">
              <p class="mb-0">จำนวนเงิน {{ cost }} บาท</p>
            </div>

            <div class="modal-footer">
              <button class="btn btn-primary" @click="confirmTransaction">ยืนยัน</button>
              <button class="btn btn-secondary" @click="showPopup = false">ยกเลิก</button>
            </div>

          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, watch, computed } from 'vue';
import { useStore } from "vuex";
const store = useStore();

const cost = ref(0);
const maxAmount = 100000;
const minAmount = 1;
const showPopup = ref(false);
const transactionType = ref('');
const currentAmount = computed(() => store.getters.getCurrentAmount);
const formatAmount = computed(() => {
  return currentAmount.value.toLocaleString();
});

watch(cost, (newValue) => {
  if (newValue > maxAmount) {
    cost.value = maxAmount;
  } else if (newValue < minAmount) {
    cost.value = minAmount;
  }
});
const transactionHistory = (type, amount) => {
  store.dispatch("addTransaction", {
    id: Date.now(),
    name: String(amount),
    type,
    datetime: new Date().toISOString()
  });
};

const confirmTransaction = () => {
  if (transactionType.value === 'ฝาก') {
    deposit();
  } else if (transactionType.value === 'ถอน') {
    withdraw();
  }
  showPopup.value = false;
};

const deposit = () => {
  if (cost.value) {
    const newAmount = currentAmount.value + Number(cost.value);
    store.dispatch("updateAmount", newAmount);
    transactionHistory("ฝาก", cost.value);
    cost.value = 0;
  }
};

const withdraw = () => {
  if (cost.value && Number(cost.value) <= currentAmount.value) {
    const newAmount = currentAmount.value - Number(cost.value);
    store.dispatch("updateAmount", newAmount);
    transactionHistory("ถอน", cost.value);
    cost.value = 0;
  } else {
    alert('ยอดเงินของคุณไม่เพียงพอ');
  }
};
</script>

<style>
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
</style>